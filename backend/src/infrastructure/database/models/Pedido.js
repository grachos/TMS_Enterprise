module.exports = (sequelize, DataTypes) => {
  const Pedido = sequelize.define('Pedido', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    agencia_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    consecutivo: {
      type: DataTypes.STRING(30),
      allowNull: false,
    },
    cotizacion_id: DataTypes.CHAR(36),
    cliente_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    sede_id: DataTypes.CHAR(36),
    fecha_pedido: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    fecha_requerida: DataTypes.DATEONLY,
    origen_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    destino_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    tipo_servicio_id: DataTypes.CHAR(36),
    tipo_operacion_id: DataTypes.CHAR(36),
    tipo_carga_id: DataTypes.CHAR(36),
    subtotal: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    iva: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    total: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    notas: DataTypes.TEXT,
    estado: {
      type: DataTypes.ENUM('borrador', 'pendiente_aprobacion', 'aprobado', 'en_ejecucion', 'completado', 'cerrado', 'anulado'),
      defaultValue: 'borrador',
    },
    creado_por: DataTypes.CHAR(36),
    aprobado_por: DataTypes.CHAR(36),
    fecha_aprobacion: DataTypes.DATE,
    motivo_anulacion: DataTypes.TEXT,
  }, {
    tableName: 'pedidos',
    timestamps: true,
    paranoid: true,
    underscored: true,
    indexes: [
      { fields: ['consecutivo'] },
      { fields: ['cliente_id'] },
      { fields: ['estado'] },
      { fields: ['agencia_id'] },
      { fields: ['fecha_pedido'] },
    ],
  });

  return Pedido;
};
