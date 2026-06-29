module.exports = (sequelize, DataTypes) => {
  const Sesion = sequelize.define('Sesion', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    usuario_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    refresh_token: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    direccion_ip: DataTypes.STRING(45),
    user_agent: DataTypes.TEXT,
    expira_en: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    revoked_at: DataTypes.DATE,
  }, {
    tableName: 'sesiones',
    timestamps: true,
    updatedAt: false,
    paranoid: false,
    underscored: true,
    indexes: [
      { fields: ['usuario_id'] },
      { fields: ['refresh_token'] },
    ],
  });

  return Sesion;
};
