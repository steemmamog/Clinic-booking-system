const { DataTypes } = require ('sequelize')
const Sequelize  = require ('../config/db.js')
const bcrypt = require ('bycrypt.js')

const User = sequelize.define ('User', {
    userId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    name:{
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    passwordHash: {
        type: DataTypes.STRING,
        allowNull: false
    },
    role: {
        type: DataTypes.ENUM ('admin, provider, customer'),
        allowNull: false
    },

});


module.exports = User