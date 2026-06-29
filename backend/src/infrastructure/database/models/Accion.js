module.exports = (sequelize, DataTypes) => {
  const Accion = sequelize.define('Accion', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    codigo: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    descripcion: DataTypes.STRING(255),
  }, {
    tableName: 'acciones',
    timestamps: false,
    underscored: true,
  });

  return Accion;
};
