module.exports = (sequelize, DataTypes) => {
  const ControlTrafico = sequelize.define('ControlTrafico', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    manifiesto_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    latitud: DataTypes.DECIMAL(10, 8),
    longitud: DataTypes.DECIMAL(11, 8),
    ubicacion_descripcion: DataTypes.STRING(300),
    evento: {
      type: DataTypes.ENUM('salida', 'llegada', 'escala', 'cargue', 'descargue', 'novedad', 'alerta', 'finalizacion'),
      allowNull: false,
    },
    descripcion: DataTypes.TEXT,
    fecha_evento: DataTypes.DATE,
    registrado_por: DataTypes.CHAR(36),
  }, {
    tableName: 'control_trafico',
    timestamps: true,
    updatedAt: false,
    paranoid: false,
    underscored: true,
    indexes: [
      { fields: ['manifiesto_id'] },
      { fields: ['fecha_evento'] },
      { fields: ['evento'] },
    ],
  });

  return ControlTrafico;
};
