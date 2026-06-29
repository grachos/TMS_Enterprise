module.exports = (sequelize, DataTypes) => {
  const RemesaRemision = sequelize.define('RemesaRemision', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    remesa_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    remision_numero: DataTypes.STRING(50),
    cantidad: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    clase_empaque_id: DataTypes.CHAR(36),
    mercancia_descripcion: DataTypes.TEXT,
    peso_bruto_kg: DataTypes.DECIMAL(12, 2),
    peso_neto_kg: DataTypes.DECIMAL(12, 2),
    volumen_m3: DataTypes.DECIMAL(10, 2),
    orden: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  }, {
    tableName: 'remesas_remisiones',
    timestamps: true,
    updatedAt: false,
    paranoid: false,
    underscored: true,
    indexes: [
      { fields: ['remesa_id'] },
    ],
  });

  return RemesaRemision;
};
