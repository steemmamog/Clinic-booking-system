const { DataTypes } = require ('sequelize')
const sequelize  = require ('../config/db')

const Services = sequelize.define ('Services', {
    serviceId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    durationMinutes: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    price: {
        type: DataTypes.DECIMAL (10, 2),
        allowNull: false
    },
    providerId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        references: {
            model: 'User',
            key: Id
        }
    },


});

module.exports = Services