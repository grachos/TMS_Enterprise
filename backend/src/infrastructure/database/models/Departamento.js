module.exports = (sequelize, DataTypes) => {
  const Departamento = sequelize.define('Departamento', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    pais_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    codigo: {
      type: DataTypes.STRING(10),
      allowNull: false,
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
    tableName: 'departamentos',
    timestamps: false,
    underscored: true,
    indexes: [
      { fields: ['pais_id'] },
    ],
  });

  return Departamento;
};
