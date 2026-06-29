module.exports = (sequelize, DataTypes) => {
  const Factura = sequelize.define('Factura', {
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
    cliente_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    fecha_emision: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    fecha_vencimiento: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    dias_credito: {
      type: DataTypes.INTEGER,
      defaultValue: 30,
    },
    subtotal: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    iva: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    retefuente: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    reteica: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    total: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    saldo_pendiente: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    notas: DataTypes.TEXT,
    estado: {
      type: DataTypes.ENUM('borrador', 'emitida', 'aprobada', 'enviada', 'pagada', 'conciliada', 'cancelada'),
      defaultValue: 'borrador',
    },
  }, {
    tableName: 'facturas',
    timestamps: true,
    paranoid: true,
    underscored: true,
    indexes: [
      { fields: ['consecutivo'] },
      { fields: ['cliente_id'] },
      { fields: ['estado'] },
      { fields: ['fecha_emision'] },
      { fields: ['fecha_vencimiento'] },
    ],
  });

  return Factura;
};
