const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

// Set default middlewares
server.use(middlewares);

// Add body parser
server.use(jsonServer.bodyParser);

// Enhanced logging middleware
server.use((req, res, next) => {
  console.log(`\n🔄 [${new Date().toISOString()}] ${req.method} ${req.path}`);
  if (req.body && Object.keys(req.body).length > 0) {
    console.log('📦 Request body:', JSON.stringify(req.body, null, 2));
  }
  if (req.query && Object.keys(req.query).length > 0) {
    console.log('🔍 Query params:', req.query);
  }
  next();
});

// Custom pagination middleware for GET /users
server.get('/users', (req, res, next) => {
  try {
    const page = parseInt(req.query._page) || 1;
    const limit = parseInt(req.query._limit) || 10;
    
    console.log(`📄 Pagination: page=${page}, limit=${limit}`);
    
    // Get all users from router
    const users = router.db.get('users').value();
    const totalCount = users.length;
    
    // Calculate pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedUsers = users.slice(startIndex, endIndex);
    
    // Set headers for pagination info
    res.setHeader('X-Total-Count', totalCount);
    res.setHeader('X-Page', page);
    res.setHeader('X-Limit', limit);
    res.setHeader('X-Total-Pages', Math.ceil(totalCount / limit));
    
    console.log(`📊 Pagination result: ${paginatedUsers.length} users (${startIndex + 1}-${Math.min(endIndex, totalCount)} of ${totalCount})`);
    
    // Send paginated response
    res.json(paginatedUsers);
  } catch (error) {
    console.error('❌ Error in pagination middleware:', error);
    next(error);
  }
});

// Custom POST /users middleware with better error handling
server.post('/users', (req, res, next) => {
  try {
    console.log('🆕 Creating new user...');
    
    // Validate request body
    if (!req.body || typeof req.body !== 'object') {
      throw new Error('Request body is missing or invalid');
    }
    
    // Check required fields
    const requiredFields = ['username', 'role', 'department', 'address'];
    const missingFields = requiredFields.filter(field => !req.body[field]);
    
    if (missingFields.length > 0) {
      throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
    }
    
    // Get current users to find max ID
    const users = router.db.get('users').value();
    let maxId = 0;
    
    if (users.length > 0) {
      maxId = Math.max(...users.map(user => parseInt(user.id) || 0));
    }
    
    // Generate new ID
    const newId = (maxId + 1).toString();
    
    // Create user object with generated ID
    const newUser = {
      id: newId,
      username: req.body.username,
      role: req.body.role,
      department: req.body.department,
      address: req.body.address,
      avatar: req.body.avatar || `https://via.placeholder.com/150/0000FF/FFFFFF?text=${req.body.username.charAt(0).toUpperCase()}`
    };
    
    console.log(`🆔 Generated ID: ${newId} for new user:`, newUser);
    
    // Add user to database
    const addedUser = router.db.get('users').push(newUser).write();
    
    console.log('✅ User created successfully:', addedUser);
    
    // Send response
    res.status(201).json(newUser);
    
  } catch (error) {
    console.error('❌ Error creating user:', error);
    res.status(400).json({
      error: 'Bad Request',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Test endpoint
server.get('/test', (req, res) => {
  res.json({ 
    message: 'Server is working!',
    timestamp: new Date().toISOString(),
    endpoints: {
      users: '/users',
      pagination: '/users?_page=1&_limit=10',
      create: 'POST /users'
    }
  });
});

// Health check endpoint
server.get('/health', (req, res) => {
  try {
    const users = router.db.get('users').value();
    res.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      totalUsers: users.length,
      database: 'connected'
    });
  } catch (error) {
    res.status(500).json({
      status: 'unhealthy',
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Use default router for other endpoints (GET /users/:id, PUT, DELETE)
server.use(router);

// Global error handling middleware
server.use((err, req, res, next) => {
  console.error('🚨 Server error:', err);
  console.error('Stack trace:', err.stack);
  
  res.status(500).json({ 
    error: 'Internal Server Error',
    message: err.message,
    timestamp: new Date().toISOString(),
    path: req.path,
    method: req.method
  });
});

// Start server
const port = 3001;
server.listen(port, () => {
  console.log('\n🚀 ========================================');
  console.log('🚀 JSON Server is running on port', port);
  console.log('🚀 ========================================');
  console.log('📡 API available at http://localhost:' + port);
  console.log('🧪 Test endpoint: http://localhost:' + port + '/test');
  console.log('💚 Health check: http://localhost:' + port + '/health');
  console.log('📊 Users endpoint: http://localhost:' + port + '/users');
  console.log('📄 Pagination: /users?_page=1&_limit=10');
  console.log('🆕 Create user: POST /users');
  console.log('⏹️  Press Ctrl+C to stop the server');
  console.log('🚀 ========================================\n');
});

// Handle process errors
process.on('uncaughtException', (err) => {
  console.error('💥 Uncaught Exception:', err);
  console.error('Stack trace:', err.stack);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('💥 Unhandled Rejection at:', promise);
  console.error('Reason:', reason);
});
