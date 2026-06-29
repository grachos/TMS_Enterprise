module.exports = (sequelize, DataTypes) => {
  const CotizacionDetalle = sequelize.define('CotizacionDetalle', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    cotizacion_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    concepto: {
      type: DataTypes.STRING(200),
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
    orden: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  }, {
    tableName: 'cotizaciones_detalle',
    timestamps: false,
    underscored: true,
    indexes: [
      { fields: ['cotizacion_id'] },
    ],
  });

  return CotizacionDetalle;
};
