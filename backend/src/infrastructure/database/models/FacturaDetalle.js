module.exports = (sequelize, DataTypes) => {
  const FacturaDetalle = sequelize.define('FacturaDetalle', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    factura_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    liquidacion_id: DataTypes.CHAR(36),
    concepto: {
      type: DataTypes.STRING(300),
      allowNull: false,
    },
    cantidad: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
    valor_unitario: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
    },
    subtotal: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
    },
    iva: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    total: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
    },
    orden: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  }, {
    tableName: 'facturas_detalle',
    timestamps: false,
    underscored: true,
    indexes: [
      { fields: ['factura_id'] },
      { fields: ['liquidacion_id'] },
    ],
  });

  return FacturaDetalle;
};
