module.exports = (sequelize, DataTypes) => {
  const TipoServicio = sequelize.define('TipoServicio', {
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
    tableName: 'tipos_servicio',
    timestamps: false,
    underscored: true,
  });

  return TipoServicio;
};
