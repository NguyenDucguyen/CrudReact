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
  if (req.body) {
    console.log('Request body:', JSON.stringify(req.body, null, 2));
  }
  next();
});

// Use default router
server.use(router);

// Start server
const port = 3001;
server.listen(port, () => {
  console.log(`🚀 JSON Server is running on port ${port}`);
  console.log(`📡 API available at http://localhost:${port}`);
  console.log(`📊 Users endpoint: http://localhost:${port}/users`);
  console.log('⏹️  Press Ctrl+C to stop the server');
});
