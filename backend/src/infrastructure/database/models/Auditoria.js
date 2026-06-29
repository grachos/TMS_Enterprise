module.exports = (sequelize, DataTypes) => {
  const Auditoria = sequelize.define('Auditoria', {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    usuario_id: DataTypes.CHAR(36),
    tabla_afectada: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    registro_id: DataTypes.CHAR(36),
    accion: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
    datos_anteriores: DataTypes.JSON,
    datos_nuevos: DataTypes.JSON,
    direccion_ip: DataTypes.STRING(45),
    user_agent: DataTypes.TEXT,
  }, {
    tableName: 'auditoria',
    timestamps: true,
    updatedAt: false,
    paranoid: false,
    underscored: true,
    indexes: [
      { fields: ['usuario_id'] },
      { fields: ['tabla_afectada'] },
      { fields: ['registro_id'] },
      { fields: ['accion'] },
      { fields: ['created_at'] },
    ],
  });

  return Auditoria;
};
