module.exports = (sequelize, DataTypes) => {
  const PedidoTarifa = sequelize.define('PedidoTarifa', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    pedido_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    tarifa_id: DataTypes.CHAR(36),
    tarifa_especial_id: DataTypes.CHAR(36),
    valor_flete: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
    },
    porcentaje_anticipo: {
      type: DataTypes.DECIMAL(5, 2),
      defaultValue: 0,
    },
    estado: {
      type: DataTypes.ENUM('pendiente', 'aprobada', 'anulada'),
      defaultValue: 'pendiente',
    },
    aprobado_por: DataTypes.CHAR(36),
  }, {
    tableName: 'pedidos_tarifas',
    timestamps: false,
    updatedAt: false,
    paranoid: false,
    underscored: true,
    indexes: [
      { fields: ['pedido_id'] },
    ],
  });

  return PedidoTarifa;
};
