const { DataTypes } = require ('sequelize');
const {sequelize} = require ('../config/db');

const AvailabiltyException = sequelize.define('AvailabilityException', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    providerId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'Users',
            key: Id
        },
    },
    date: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    reason: {
        type: DataTypes.TEXT,
        allowNull: false
    },

});

module.exports = AvailabiltyException