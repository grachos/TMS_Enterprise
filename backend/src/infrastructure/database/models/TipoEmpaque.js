module.exports = (sequelize, DataTypes) => {
  const TipoEmpaque = sequelize.define('TipoEmpaque', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    codigo: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'tipos_empaque',
    timestamps: false,
    underscored: true,
  });

  return TipoEmpaque;
};
