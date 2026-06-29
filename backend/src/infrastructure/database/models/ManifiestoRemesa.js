module.exports = (sequelize, DataTypes) => {
  const ManifiestoRemesa = sequelize.define('ManifiestoRemesa', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    manifiesto_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    remesa_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    orden: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  }, {
    tableName: 'manifiestos_remesas',
    timestamps: false,
    updatedAt: false,
    paranoid: false,
    underscored: true,
    indexes: [
      { unique: true, fields: ['manifiesto_id', 'remesa_id'] },
    ],
  });

  return ManifiestoRemesa;
};
