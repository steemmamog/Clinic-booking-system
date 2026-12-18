const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Booking = sequelize.define('Booking', {
  id: { 
    type: DataTypes.UUID, 
    defaultValue: DataTypes.UUIDV4, 
    primaryKey: true 
  },
  customerId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'Users', key: 'id' },
  },
  providerId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'Users', key: 'id' },
  },
  serviceId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'Services', key: 'id' },
  },
  startAt: { 
    type: DataTypes.DATE, 
    allowNull: false 
  },
  endAt: { 
    type: DataTypes.DATE, 
    allowNull: false
 },
  status: {
    type: DataTypes.ENUM('pending', 'confirmed', 'cancelled', 'completed'),
    allowNull: false,
    defaultValue: 'pending',
  },
  confirmedAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  cancelledAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  cancelledBy: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'Users',
      key: 'Id'
    },
  },

  CancelReason: {
    type: DataTypes.TEXT,
    allowNull: false
  }
});

module.exports = Booking;