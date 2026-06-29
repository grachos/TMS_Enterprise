module.exports = (sequelize, DataTypes) => {
  const Conductor = sequelize.define('Conductor', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    tercero_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
      unique: true,
    },
    licencia_conduccion: DataTypes.STRING(30),
    categoria_licencia: DataTypes.STRING(10),
    fecha_vencimiento_licencia: DataTypes.DATEONLY,
    fecha_examen_medico: DataTypes.DATEONLY,
    fecha_vencimiento_curso: DataTypes.DATEONLY,
    numero_interno: DataTypes.STRING(30),
    observaciones: DataTypes.TEXT,
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'conductores',
    timestamps: true,
    paranoid: true,
    underscored: true,
    indexes: [
      { fields: ['licencia_conduccion'] },
      { fields: ['activo'] },
    ],
  });

  return Conductor;
};
