module.exports = (sequelize, DataTypes) => {
  const PagoDetalle = sequelize.define('PagoDetalle', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    pago_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    documento_tipo: {
      type: DataTypes.ENUM('liquidacion', 'factura', 'anticipo', 'nota_contable'),
      allowNull: false,
    },
    documento_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    valor_aplicado: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
    },
  }, {
    tableName: 'pagos_detalle',
    timestamps: false,
    updatedAt: false,
    paranoid: false,
    underscored: true,
    indexes: [
      { fields: ['pago_id'] },
      { fields: ['documento_tipo', 'documento_id'] },
    ],
  });

  return PagoDetalle;
};
