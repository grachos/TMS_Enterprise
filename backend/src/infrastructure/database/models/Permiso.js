module.exports = (sequelize, DataTypes) => {
  const Permiso = sequelize.define('Permiso', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    modulo_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    accion_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    codigo: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    descripcion: DataTypes.STRING(255),
  }, {
    tableName: 'permisos',
    timestamps: true,
    paranoid: false,
    underscored: true,
    indexes: [
      { fields: ['modulo_id'] },
      { fields: ['codigo'] },
    ],
  });

  return Permiso;
};
