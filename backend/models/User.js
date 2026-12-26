const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = sequelize.define("User", {
    name: {
        type: DataTypes.STRING(150),
        allowNull: false
    },

    email: {
        type: DataTypes.STRING(150),
        allowNull: false,
        unique: true
    },

    password: {
        type: DataTypes.STRING(255),
        allowNull: false
    },

    phone: {
        type: DataTypes.STRING(30),
        allowNull: true
    },

    role: {
        type: DataTypes.ENUM(
            "customer",
            "admin",
            "sales_agent",
            "delivery_agent"
        ),
        allowNull: false,
        defaultValue: "customer"
    },

    isActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    }

}, {
    tableName: "users"
});

module.exports = User;