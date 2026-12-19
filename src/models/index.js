const sequelize = require('../config/db');
const User = require('./user');
const Service = require('./service');
const Booking = require('./booking');
const Availability = require('./availability');
const AvailabilityException = require('./availabilityException');


User.hasMany(Service, { 
    foreignKey: 'providerId', 
    as: 'services' 
});
Service.belongsTo(User, { 
    foreignKey: 'providerId', 
    as: 'provider' 
});

User.hasMany(Availability, { 
    foreignKey: 'providerId', 
    as: 'availability' 
});
Availability.belongsTo(User, { 
    foreignKey: 'providerId', 
    as: 'provider' 
});

User.hasMany(AvailabilityException, { 
    foreignKey: 'providerId', 
    as: 'daysOff' 
});
AvailabilityException.belongsTo(User, { 
    foreignKey: 'providerId', 
    as: 'provider' 
});

User.hasMany(Booking, { 
    foreignKey: 'customerId', 
    as: 'customerBookings' 
});
Booking.belongsTo(User, { 
    foreignKey: 'customerId', 
    as: 'customer' 
});

User.hasMany(Booking, { 
    foreignKey: 'providerId', 
    as: 'providerBookings' 
});
Booking.belongsTo(User, { 
    foreignKey: 'providerId', 
    as: 'provider' 
});

Booking.belongsTo(User, 
    { foreignKey: 'cancelledBy', 
        as: 'cancelledByUser' 
    });

Service.hasMany(Booking, { 
    foreignKey: 'serviceId', 
    as: 'bookings' 
});
Booking.belongsTo(Service, { 
    foreignKey: 'serviceId', 
    as: 'service' });

module.exports = {sequelize, User, Service, Booking, Availability, AvailabilityException,};