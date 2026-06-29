module.exports = (sequelize, DataTypes) => {
  const RolesPermiso = sequelize.define('RolesPermiso', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    rol_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    permiso_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
  }, {
    tableName: 'roles_permisos',
    timestamps: false,
    paranoid: false,
    underscored: true,
    indexes: [
      { unique: true, fields: ['rol_id', 'permiso_id'] },
    ],
  });

  return RolesPermiso;
};
