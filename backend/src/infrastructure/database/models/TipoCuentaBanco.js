module.exports = (sequelize, DataTypes) => {
  const TipoCuentaBanco = sequelize.define('TipoCuentaBanco', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    codigo: {
      type: DataTypes.STRING(10),
      allowNull: false,
      unique: true,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
  }, {
    tableName: 'tipos_cuenta_banco',
    timestamps: false,
    underscored: true,
  });

  return TipoCuentaBanco;
};
