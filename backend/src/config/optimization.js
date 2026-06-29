module.exports = {
  compression: {
    level: 6,
    threshold: 1024,
    memLevel: 8,
  },

  rateLimiting: {
    global: { windowMs: 60000, max: 100 },
    auth: { windowMs: 900000, max: 10 },
    api: { windowMs: 60000, max: 300 },
  },

  cache: {
    defaultTTL: 300,
    dashboardTTL: 60,
    catalogosTTL: 3600,
    maxKeys: 500,
  },

  pagination: {
    defaultLimit: 20,
    maxLimit: 100,
  },

  upload: {
    maxSize: 10 * 1024 * 1024,
    allowedTypes: [
      'image/jpeg', 'image/png', 'image/gif', 'application/pdf',
      'text/csv',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ],
  },

  queryOptimization: {
    enableEagerLoading: true,
    maxNestedIncludeLevel: 3,
    enableSubQuery: false,
  },

  slowQueryThreshold: 500,
};
