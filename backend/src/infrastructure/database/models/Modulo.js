module.exports = (sequelize, DataTypes) => {
  const Modulo = sequelize.define('Modulo', {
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
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    descripcion: DataTypes.TEXT,
    icono: DataTypes.STRING(100),
    ruta: DataTypes.STRING(200),
    orden: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'modulos',
    timestamps: true,
    paranoid: false,
    underscored: true,
  });

  return Modulo;
};
