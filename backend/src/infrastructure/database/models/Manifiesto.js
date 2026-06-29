module.exports = (sequelize, DataTypes) => {
  const Manifiesto = sequelize.define('Manifiesto', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    agencia_id: { type: DataTypes.CHAR(36), allowNull: false },
    consecutivo: { type: DataTypes.STRING(30), allowNull: false },
    ciudad_origen_id: { type: DataTypes.CHAR(36), allowNull: false },
    ciudad_destino_id: { type: DataTypes.CHAR(36), allowNull: false },
    tipo_despacho_id: { type: DataTypes.CHAR(36), allowNull: false },
    vehiculo_id: { type: DataTypes.CHAR(36), allowNull: false },
    conductor_id: { type: DataTypes.CHAR(36), allowNull: false },
    semirremolque_id: DataTypes.CHAR(36),
    ruta_descripcion: DataTypes.STRING(500),
    total_remesas: { type: DataTypes.INTEGER, defaultValue: 0 },
    total_peso_kg: { type: DataTypes.DECIMAL(14, 2), defaultValue: 0 },
    total_volumen_m3: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
    total_valor_declarado: { type: DataTypes.DECIMAL(20, 2), defaultValue: 0 },
    total_costos: { type: DataTypes.DECIMAL(18, 2), defaultValue: 0 },
    total_ingresos: { type: DataTypes.DECIMAL(18, 2), defaultValue: 0 },
    total_anticipos: { type: DataTypes.DECIMAL(18, 2), defaultValue: 0 },
    fecha_salida: DataTypes.DATE,
    fecha_llegada: DataTypes.DATE,
    kilometros_planificados: DataTypes.DECIMAL(10, 2),
    kilometros_reales: DataTypes.DECIMAL(10, 2),
    estado: {
      type: DataTypes.ENUM('borrador', 'consolidado', 'despachado', 'en_ruta', 'completado', 'facturado', 'pagado', 'anulado'),
      defaultValue: 'borrador',
    },
    xml_mintransporte_enviado: { type: DataTypes.BOOLEAN, defaultValue: false },
    xml_mintransporte_respuesta: DataTypes.TEXT,
    creado_por: DataTypes.CHAR(36),
  }, {
    tableName: 'manifiestos',
    timestamps: true,
    paranoid: true,
    underscored: true,
    indexes: [
      { fields: ['consecutivo'] },
      { fields: ['estado'] },
      { fields: ['vehiculo_id'] },
      { fields: ['agencia_id'] },
    ],
  });

  return Manifiesto;
};
