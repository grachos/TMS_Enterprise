module.exports = (sequelize, DataTypes) => {
  const UnidadMedida = sequelize.define('UnidadMedida', {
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
    categoria: {
      type: DataTypes.ENUM('peso', 'volumen', 'longitud', 'unidad'),
      allowNull: false,
    },
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'unidades_medida',
    timestamps: false,
    underscored: true,
  });

  return UnidadMedida;
};
