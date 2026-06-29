module.exports = (sequelize, DataTypes) => {
  const TipoOperacion = sequelize.define('TipoOperacion', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    codigo: {
      type: DataTypes.STRING(30),
      allowNull: false,
      unique: true,
    },
    nombre: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'tipos_operacion',
    timestamps: false,
    underscored: true,
  });

  return TipoOperacion;
};
