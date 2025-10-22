const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

// Set default middlewares
server.use(middlewares);

// Add body parser
server.use(jsonServer.bodyParser);

// Simple logging middleware
server.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  if (req.body && Object.keys(req.body).length > 0) {
    console.log('Request body:', JSON.stringify(req.body, null, 2));
  }
  next();
});

// Custom pagination middleware for GET /users
server.get('/users', (req, res, next) => {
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
});

// Auto-ID generation middleware for POST /users
server.post('/users', (req, res, next) => {
  try {
    if (!req.body || typeof req.body !== 'object') {
      throw new Error('Invalid request body');
    }
    
    // Get current users to find max ID
    const users = router.db.get('users').value();
    let maxId = 0;
    
    if (users.length > 0) {
      maxId = Math.max(...users.map(user => parseInt(user.id) || 0));
    }
    
    // Generate new ID
    const newId = (maxId + 1).toString();
    req.body.id = newId;
    
    console.log(`🆔 Generated ID: ${newId} for new user`);
    
    // Continue to default router
    next();
  } catch (error) {
    console.error('❌ Error in auto-ID middleware:', error);
    res.status(400).json({
      error: 'Bad Request',
      message: error.message
    });
  }
});

// Test endpoint
server.get('/test', (req, res) => {
  res.json({ message: 'Server is working!' });
});

// Use default router for other endpoints
server.use(router);

// Error handling middleware
server.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ 
    error: 'Internal Server Error',
    message: err.message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

// Start server
const port = 3001;
server.listen(port, () => {
  console.log(`🚀 JSON Server is running on port ${port}`);
  console.log(`📡 API available at http://localhost:${port}`);
  console.log(`🧪 Test endpoint: http://localhost:${port}/test`);
  console.log(`📊 Users endpoint: http://localhost:${port}/users`);
  console.log(`📄 Pagination: /users?_page=1&_limit=10`);
  console.log('⏹️  Press Ctrl+C to stop the server');
});

// Handle process errors
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});
