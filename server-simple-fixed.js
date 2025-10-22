const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

// Set default middlewares
server.use(middlewares);

// Add body parser
server.use(jsonServer.bodyParser);

// Simple logging
server.use((req, res, next) => {
  console.log(`\n🔄 [${new Date().toISOString()}] ${req.method} ${req.path}`);
  if (req.body && Object.keys(req.body).length > 0) {
    console.log('📦 Request body:', JSON.stringify(req.body, null, 2));
  }
  next();
});

// Test endpoint
server.get('/test', (req, res) => {
  res.json({ 
    message: 'Server is working!',
    timestamp: new Date().toISOString()
  });
});

// Health check
server.get('/health', (req, res) => {
  try {
    const users = router.db.get('users').value();
    res.json({
      status: 'healthy',
      totalUsers: users.length,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      error: error.message
    });
  }
});

// Custom GET /users with pagination
server.get('/users', (req, res) => {
  try {
    const page = parseInt(req.query._page) || 1;
    const limit = parseInt(req.query._limit) || 5;
    
    console.log(`📄 Pagination: page=${page}, limit=${limit}`);
    
    const users = router.db.get('users').value();
    const totalCount = users.length;
    
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedUsers = users.slice(startIndex, endIndex);
    
    res.setHeader('X-Total-Count', totalCount);
    res.setHeader('X-Page', page);
    res.setHeader('X-Limit', limit);
    res.setHeader('X-Total-Pages', Math.ceil(totalCount / limit));
    
    console.log(`📊 Pagination result: ${paginatedUsers.length} users`);
    res.json(paginatedUsers);
    
  } catch (error) {
    console.error('❌ Error in GET /users:', error);
    res.status(500).json({ error: error.message });
  }
});

// Custom POST /users - CREATE USER
server.post('/users', (req, res) => {
  try {
    console.log('🆕 Creating new user...');
    
    // Validate request
    if (!req.body || typeof req.body !== 'object') {
      throw new Error('Invalid request body');
    }
    
    // Check required fields
    const { username, role, department, address } = req.body;
    if (!username || !role || !department || !address) {
      throw new Error('Missing required fields: username, role, department, address');
    }
    
    // Get current users to find max ID
    const users = router.db.get('users').value();
    let maxId = 0;
    
    if (users.length > 0) {
      maxId = Math.max(...users.map(user => parseInt(user.id) || 0));
    }
    
    // Generate new ID
    const newId = (maxId + 1).toString();
    
    // Create user object
    const newUser = {
      id: newId,
      username: username.trim(),
      role: role.trim(),
      department: department.trim(),
      address: address.trim(),
      avatar: req.body.avatar || `https://via.placeholder.com/150/0000FF/FFFFFF?text=${username.charAt(0).toUpperCase()}`
    };
    
    console.log(`🆔 Generated ID: ${newId} for new user:`, newUser);
    
    // Add to database
    const addedUser = router.db.get('users').push(newUser).write();
    
    console.log('✅ User created successfully!');
    console.log('📊 Total users now:', router.db.get('users').value().length);
    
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



// Use default router for other endpoints
server.use(router);

// Error handling
server.use((err, req, res, next) => {
  console.error('🚨 Server error:', err);
  res.status(500).json({ 
    error: 'Internal Server Error',
    message: err.message
  });
});

// Start server
const port = 3001;
server.listen(port, () => {
  console.log('\n🚀 ========================================');
  console.log('🚀 Simple Fixed Server is running on port', port);
  console.log('🚀 ========================================');
  console.log('📡 API: http://localhost:' + port);
  console.log('🧪 Test: http://localhost:' + port + '/test');
  console.log('💚 Health: http://localhost:' + port + '/health');
  console.log('📊 Users: http://localhost:' + port + '/users');
  console.log('🆕 Create: POST /users');
  console.log('⏹️  Press Ctrl+C to stop');
  console.log('🚀 ========================================\n');
});

// Handle process errors
process.on('uncaughtException', (err) => {
  console.error('💥 Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('💥 Unhandled Rejection:', reason);
});
