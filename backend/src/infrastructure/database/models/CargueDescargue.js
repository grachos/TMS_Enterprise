module.exports = (sequelize, DataTypes) => {
  const CargueDescargue = sequelize.define('CargueDescargue', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    remesa_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    tipo: {
      type: DataTypes.ENUM('cargue', 'descargue'),
      allowNull: false,
    },
    fecha_inicio: DataTypes.DATE,
    fecha_fin: DataTypes.DATE,
    lugar: DataTypes.STRING(300),
    responsable_nombre: DataTypes.STRING(200),
    responsable_documento: DataTypes.STRING(30),
    observaciones: DataTypes.TEXT,
    foto_url: DataTypes.TEXT,
    firma_url: DataTypes.TEXT,
  }, {
    tableName: 'cargues_descargues',
    timestamps: true,
    updatedAt: false,
    paranoid: false,
    underscored: true,
    indexes: [
      { fields: ['remesa_id'] },
      { fields: ['tipo'] },
    ],
  });

  return CargueDescargue;
};
