const compression = require('compression');
const { cacheMiddleware } = require('../../infrastructure/cache/queryCache');

const shouldCompress = (req, res) => {
  if (req.headers['x-no-compression']) return false;
  return compression.filter(req, res);
};

const compressionMiddleware = compression({
  filter: shouldCompress,
  level: 6,
  threshold: 1024,
  memLevel: 8,
});

const cacheDuration = {
  dashboard: 60,
  catalogos: 3600,
  remesas: 120,
  clientes: 300,
  usuarios: 300,
};

const cacheByRoute = (routeType) => cacheMiddleware(cacheDuration[routeType] || 60);

module.exports = { compressionMiddleware, cacheByRoute };
