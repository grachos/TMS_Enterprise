const NodeCache = require('node-cache');

const cache = new NodeCache({
  stdTTL: 300,
  checkperiod: 60,
  useClones: false,
  maxKeys: 500,
});

const cacheMiddleware = (duration) => (req, res, next) => {
  if (req.method !== 'GET') return next();

  const key = `cache:${req.originalUrl || req.url}`;
  const cached = cache.get(key);

  if (cached) {
    return res.json({
      ...cached,
      meta: { ...cached.meta, cached: true },
    });
  }

  const originalJson = res.json.bind(res);
  res.json = function (body) {
    cache.set(key, body, duration);
    return originalJson(body);
  };

  next();
};

const invalidateCache = (pattern) => {
  const keys = cache.keys().filter((k) => k.includes(pattern));
  keys.forEach((k) => cache.del(k));
};

const clearCache = () => cache.flushAll();

module.exports = { cache, cacheMiddleware, invalidateCache, clearCache };
