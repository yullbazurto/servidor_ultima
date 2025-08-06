'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Proyecto_daw extends Model {
    static associate(models) {}
  }
  Proyecto_daw.init({
    grupo: DataTypes.STRING,
    titulo: DataTypes.STRING,
    calificacion: DataTypes.DECIMAL(5, 2)
  }, {
    sequelize,
    modelName: 'Proyecto_daw',
    tableName: 'proyectos_daw', // Nombre exacto en MySQL
    timestamps: false
  });
  return Proyecto_daw;
};
