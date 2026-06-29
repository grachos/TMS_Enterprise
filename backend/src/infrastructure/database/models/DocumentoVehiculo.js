module.exports = (sequelize, DataTypes) => {
  const DocumentoVehiculo = sequelize.define('DocumentoVehiculo', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    vehiculo_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    tipo_documento: {
      type: DataTypes.ENUM('soat', 'rtm', 'seguro_contractual', 'seguro_extracontractual', 'tarjeta_operacion', 'otro'),
      allowNull: false,
    },
    numero: DataTypes.STRING(100),
    fecha_expedicion: DataTypes.DATEONLY,
    fecha_vencimiento: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    archivo_url: DataTypes.TEXT,
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'documentos_vehiculo',
    timestamps: true,
    updatedAt: false,
    paranoid: false,
    underscored: true,
    indexes: [
      { fields: ['vehiculo_id'] },
      { fields: ['fecha_vencimiento'] },
    ],
  });

  return DocumentoVehiculo;
};
