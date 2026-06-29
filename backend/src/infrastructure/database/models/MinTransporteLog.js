module.exports = (sequelize, DataTypes) => {
  const MinTransporteLog = sequelize.define('MinTransporteLog', {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    manifiesto_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    tipo: {
      type: DataTypes.ENUM('envio', 'consulta', 'validacion'),
      allowNull: false,
    },
    xml_enviado: DataTypes.TEXT,
    xml_respuesta: DataTypes.TEXT,
    estado: {
      type: DataTypes.ENUM('exitoso', 'fallido', 'pendiente'),
      allowNull: false,
    },
    codigo_error: DataTypes.STRING(100),
    mensaje_error: DataTypes.TEXT,
    intentos: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
  }, {
    tableName: 'mintransporte_log',
    timestamps: true,
    updatedAt: false,
    paranoid: false,
    underscored: true,
    indexes: [
      { fields: ['manifiesto_id'] },
      { fields: ['estado'] },
      { fields: ['created_at'] },
    ],
  });

  return MinTransporteLog;
};
