module.exports = (sequelize, DataTypes) => {
  const UsuariosPermisoEspecial = sequelize.define('UsuariosPermisoEspecial', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    usuario_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    permiso_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    concedido: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'usuarios_permisos_especiales',
    timestamps: false,
    paranoid: false,
    underscored: true,
    indexes: [
      { unique: true, fields: ['usuario_id', 'permiso_id'] },
    ],
  });

  return UsuariosPermisoEspecial;
};
