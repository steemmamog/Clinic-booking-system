const { DataTypes } = require ('sequelize');
const sequelize = require ('../config/db');

const Availabilty = sequelize.define ('Availabilty', {
    availabilityId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4
    },

    providerId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        references: {
            model: 'Provider',
            key: Id
        }
    },
    dayOfWeek: {
        type: DataTypes.INTEGER,
        validate: {min: 0, max: 6}
    },

   startTime: {
    type: DataTypes.TIME
   },
   endTime: {
    type: DataTypes.TIME
   },

});

module.exports = Availabilty