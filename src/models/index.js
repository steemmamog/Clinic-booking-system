const Sequelize = require ('../config/db');
const User = require ('./user');
const Service = require ('./service');
const Booking = require ('./Booking');
const Availability = require ('./availability');
const AvailabilityException = require ('./availabilityException')

User.hasMany (Service, {
    foreignKey: 'providerId',
    as: 'services'
});
Service.belongsTo (User, {
    foreignKey: 'ProviderId',
    as: 'provider'
});

User.hasMany (Booking, {
    foreignKey: 'customerId',
    as: 'customerBookings'
});
Booking.belongsTo(User, {
    foreignKey: 'customerId',
    as: 'customer'
});
User.hasMany (Availability, {
    foreignKey: 'providerId',
    as: 'provider'
});
Availability.belongsTo (Availability, {
    foreignKey: 'providerId',
    as: 'availability'
});
User.hasMany (Booking, {
    foreignKey: 'providerId',
    as: 'providerBookings'
});
User.belongsTo (Booking, {
    foreignKey: 'providerId',
    as: 'provider'
});
User.hasMany(Service, {
    foreignKey: 'serviceId',
    as: 'bookings'
});
Booking.belongsTo (Service, {
    foreignKey: 'serviceId',
    as: 'services'
});
User.hasMany (AvailabilityException, {
    foreignKey: 'providerId',
    as: 'daysOff'
});
AvailabilityException.belongsTo(User,{
    foreignKey: 'providerId',
    as: 'provider'
});
module.exports = {Sequelize, User, Service, Booking, Availability}