const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

// Set default middlewares (logger, static, cors and no-cache)
server.use(middlewares);

// Add JSON body parser middleware
server.use(jsonServer.bodyParser);

// Add custom middleware before router
server.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`, req.body);
  
  // Auto-generate ID for new users
  if (req.method === 'POST' && req.path === '/users') {
    try {
      // Ensure req.body exists and is an object
      if (!req.body || typeof req.body !== 'object') {
        console.error('Invalid request body:', req.body);
        return res.status(400).json({ error: 'Invalid request body' });
      }
      
      const users = router.db.get('users').value();
      const maxId = Math.max(...users.map(u => parseInt(u.id) || 0), 0);
      const newId = (maxId + 1).toString();
      
      // Modify request body to include auto-generated ID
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
  console.log('Press Ctrl+C to stop the server');
});
