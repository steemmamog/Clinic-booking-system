const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Service = sequelize.define('Service', {
  id: { 
    type: DataTypes.UUID, 
    defaultValue: DataTypes.UUIDV4, 
    primaryKey: true 
},
  name: { 
    type: DataTypes.STRING, allowNull: false 
},
 durationMinutes: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
},
  price: { 
    type: DataTypes.DECIMAL(10, 2), 
    allowNull: false 
},
  providerId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'Users', key: 'id' },
  },
});

module.exports = Service;