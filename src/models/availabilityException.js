const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const AvailabilityException = sequelize.define('AvailabilityException', {
  id: { 
    type: DataTypes.UUID, 
    defaultValue: DataTypes.UUIDV4, 
    primaryKey: true 
  },
  providerId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'Users', key: 'id' },
  },
  date: { 
    type: DataTypes.DATEONLY, 
    allowNull: false 
  },
  reason: { 
    type: DataTypes.STRING, 
    allowNull: true 
  },
});

module.exports = AvailabilityException;