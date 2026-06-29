module.exports = (sequelize, DataTypes) => {
  const Cumplido = sequelize.define('Cumplido', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    remesa_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    manifiesto_id: DataTypes.CHAR(36),
    fecha_entrega: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    persona_recibe: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    documento_recibe: DataTypes.STRING(30),
    firma_url: DataTypes.TEXT,
    foto_entrega_url: DataTypes.TEXT,
    novedades: DataTypes.TEXT,
    estado: {
      type: DataTypes.ENUM('pendiente', 'cumplido', 'devuelto', 'anulado'),
      defaultValue: 'pendiente',
    },
  }, {
    tableName: 'cumplidos',
    timestamps: true,
    paranoid: true,
    underscored: true,
    indexes: [
      { fields: ['remesa_id'] },
      { fields: ['estado'] },
      { fields: ['fecha_entrega'] },
    ],
  });

  return Cumplido;
};
