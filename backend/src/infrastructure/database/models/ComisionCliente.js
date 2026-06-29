module.exports = (sequelize, DataTypes) => {
  const ComisionCliente = sequelize.define('ComisionCliente', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    cliente_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    tipo_comision: {
      type: DataTypes.ENUM('porcentaje', 'valor_fijo'),
      allowNull: false,
    },
    valor: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
    },
    aplica_sobre: {
      type: DataTypes.ENUM('flete', 'total'),
    },
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'comisiones_cliente',
    timestamps: true,
    updatedAt: false,
    paranoid: false,
    underscored: true,
  });

  return ComisionCliente;
};
