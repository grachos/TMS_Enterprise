module.exports = (sequelize, DataTypes) => {
  const TarifaEspecial = sequelize.define('TarifaEspecial', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    cliente_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    tarifa_base_id: DataTypes.CHAR(36),
    ciudad_origen_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    ciudad_destino_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    tipo_vehiculo_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    tipo_carga_id: DataTypes.CHAR(36),
    valor_flete: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
    },
    porcentaje_anticipo: {
      type: DataTypes.DECIMAL(5, 2),
      defaultValue: 0,
    },
    markup_porcentaje: {
      type: DataTypes.DECIMAL(5, 2),
      defaultValue: 0,
    },
    vigencia_desde: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    vigencia_hasta: DataTypes.DATEONLY,
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'tarifas_especiales',
    timestamps: true,
    paranoid: true,
    underscored: true,
    indexes: [
      { fields: ['cliente_id'] },
      { fields: ['ciudad_origen_id', 'ciudad_destino_id'] },
      { fields: ['vigencia_desde', 'vigencia_hasta'] },
    ],
  });

  return TarifaEspecial;
};
