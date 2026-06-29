const { QueryTypes } = require('sequelize');
const { sequelize } = require('../database/models');

const QUERY_PATTERNS = {
  DASHBOARD_COUNTS: 'dashboard_counts',
  REMESAS_RECIENTES: 'remesas_recientes',
  CLIENTES_ACTIVOS: 'clientes_activos',
  INGRESOS_PERIODO: 'ingresos_periodo',
};

const optimizedQueries = {
  [QUERY_PATTERNS.DASHBOARD_COUNTS]: `
    SELECT
      (SELECT COUNT(*) FROM remesas WHERE deleted_at IS NULL AND created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)) as remesas_mes,
      (SELECT COUNT(*) FROM manifiestos WHERE deleted_at IS NULL AND created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)) as manifiestos_mes,
      (SELECT COUNT(*) FROM remesas WHERE estado = 'en_transito') as viajes_activos,
      (SELECT COALESCE(SUM(total), 0) FROM facturas WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY) AND deleted_at IS NULL) as ingresos_mes
  `,

  [QUERY_PATTERNS.INGRESOS_PERIODO]: `
    SELECT
      DATE_FORMAT(f.created_at, '%Y-%m') as mes,
      SUM(f.total) as ingresos,
      COUNT(f.id) as facturas
    FROM facturas f
    WHERE f.created_at >= :fecha_inicio
      AND f.deleted_at IS NULL
      AND f.estado = 'pagada'
    GROUP BY DATE_FORMAT(f.created_at, '%Y-%m')
    ORDER BY mes ASC
  `,
};

const executeOptimized = async (pattern, replacements = {}) => {
  const query = optimizedQueries[pattern];
  if (!query) throw new Error(`Query pattern '${pattern}' not found`);

  return sequelize.query(query, {
    type: QueryTypes.SELECT,
    replacements,
  });
};

const recommendIndexes = (tableName) => {
  const indexRecommendations = {
    remesas: [
      { columns: 'estado, deleted_at', type: 'INDEX', name: 'idx_remesas_estado_deleted' },
      { columns: 'cliente_id, deleted_at', type: 'INDEX', name: 'idx_remesas_cliente_deleted' },
      { columns: 'conductor_id, deleted_at', type: 'INDEX', name: 'idx_remesas_conductor_deleted' },
      { columns: 'fecha_cargue, deleted_at', type: 'INDEX', name: 'idx_remesas_fecha_cargue' },
    ],
    manifiestos: [
      { columns: 'estado, deleted_at', type: 'INDEX', name: 'idx_manifiestos_estado' },
      { columns: 'fecha_salida, deleted_at', type: 'INDEX', name: 'idx_manifiestos_fecha_salida' },
    ],
    facturas: [
      { columns: 'estado, deleted_at, created_at', type: 'INDEX', name: 'idx_facturas_estado_fecha' },
      { columns: 'remesa_id, deleted_at', type: 'INDEX', name: 'idx_facturas_remesa' },
    ],
    auditoria: [
      { columns: 'tabla_afectada, created_at', type: 'INDEX', name: 'idx_auditoria_tabla_fecha' },
      { columns: 'usuario_id, created_at', type: 'INDEX', name: 'idx_auditoria_usuario_fecha' },
    ],
  };

  return indexRecommendations[tableName] || [];
};

module.exports = {
  executeOptimized,
  recommendIndexes,
  QUERY_PATTERNS,
};
