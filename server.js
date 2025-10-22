const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

// Set default middlewares (logger, static, cors and no-cache)
server.use(middlewares);

// Add JSON body parser middleware
server.use(jsonServer.bodyParser);

// Add custom routes before JSON Server router
server.get('/echo', (req, res) => {
  res.jsonp(req.query);
});

// Add custom middleware before router
server.use((req, res, next) => {
  if (req.method === 'GET' && req.path.includes('/users')) {
    // Handle pagination for users endpoint
    const { _page, _limit } = req.query;
    if (_page && _limit) {
      const page = parseInt(_page);
      const limit = parseInt(_limit);
      const startIndex = (page - 1) * limit;
      const endIndex = page * limit;
      
      // Get all users
      const users = router.db.get('users').value();
      
      // Apply pagination
      const paginatedUsers = users.slice(startIndex, endIndex);
      
      // Set total count header
      res.setHeader('X-Total-Count', users.length);
      
      // Return paginated results
      res.jsonp(paginatedUsers);
      return;
    }
  }
  
  // Auto-generate ID for new users
  if (req.method === 'POST' && req.path === '/users') {
    try {
      if (!req.body || typeof req.body !== 'object') {
        return res.status(400).json({ error: 'Invalid request body' });
      }
  
      const users = router.db.get('users').value();
  
     
      const maxId = users.length > 0 
        ? Math.max(...users.map(u => Number(u.id) || 0)) 
        : 0;
  
      const newId = maxId + 1;
  
      req.body.id = newId; 
  
      console.log('Auto-generated ID:', newId, 'for user:', req.body.username);
    } catch (error) {
      console.error('Error generating ID:', error);
      return res.status(500).json({ error: 'Failed to generate user ID' });
    }
  }
  
  
  next();
});

// Use default router
server.use(router);

// Start server
const port = 3001;
server.listen(port, () => {
  console.log(`JSON Server is running on port ${port}`);
  console.log(`API available at http://localhost:${port}`);
});
