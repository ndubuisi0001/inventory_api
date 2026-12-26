const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Address = sequelize.define("Address", {
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    addressLine: {
        type: DataTypes.STRING(255),
        allowNull: false
    },

    city: {
        type: DataTypes.STRING(100),
        allowNull: false
    },

    state: {
        type: DataTypes.STRING(100),
        allowNull: false
    },

    country: {
        type: DataTypes.STRING(100),
        allowNull: false
    },

    postalCode: {
        type: DataTypes.STRING(20),
        allowNull: true
    },

    isDefault: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    }

}, {
    tableName: "addresses"
});

module.exports = Address;