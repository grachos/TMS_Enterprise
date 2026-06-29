module.exports = (sequelize, DataTypes) => {
  const TipoNotaContable = sequelize.define('TipoNotaContable', {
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
    tipo: {
      type: DataTypes.ENUM('debito', 'credito'),
      allowNull: false,
    },
  }, {
    tableName: 'tipos_nota_contable',
    timestamps: false,
    underscored: true,
  });

  return TipoNotaContable;
};
