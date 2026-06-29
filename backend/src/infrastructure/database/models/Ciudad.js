module.exports = (sequelize, DataTypes) => {
  const Ciudad = sequelize.define('Ciudad', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    departamento_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    codigo: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
    nombre: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    codigo_postal: DataTypes.STRING(10),
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'ciudades',
    timestamps: false,
    underscored: true,
    indexes: [
      { fields: ['departamento_id'] },
      { fields: ['nombre'] },
    ],
  });

  return Ciudad;
};
