module.exports = (sequelize, DataTypes) => {
  const CuentaBancaria = sequelize.define('CuentaBancaria', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    tercero_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    banco_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    tipo_cuenta_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    numero_cuenta: {
      type: DataTypes.STRING(30),
      allowNull: false,
    },
    titular: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    documento_titular: DataTypes.STRING(30),
    es_principal: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    activa: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'cuentas_bancarias',
    timestamps: true,
    updatedAt: false,
    paranoid: false,
    underscored: true,
    indexes: [
      { fields: ['tercero_id'] },
    ],
  });

  return CuentaBancaria;
};
