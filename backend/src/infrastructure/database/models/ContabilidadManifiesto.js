module.exports = (sequelize, DataTypes) => {
  const ContabilidadManifiesto = sequelize.define('ContabilidadManifiesto', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    manifiesto_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
      unique: true,
    },
    total_ingresos: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    total_costos_transporte: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    total_combustible: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    total_peajes: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    total_anticipos: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    total_comisiones: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    total_otros_costos: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    utilidad_bruta: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    margen_porcentaje: {
      type: DataTypes.DECIMAL(5, 2),
      defaultValue: 0,
    },
  }, {
    tableName: 'contabilidad_manifiesto',
    timestamps: true,
    paranoid: false,
    underscored: true,
  });

  return ContabilidadManifiesto;
};
