"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("users", {
            id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                autoIncrement: true,
                primaryKey: true
            },

            name: {
                type: Sequelize.STRING(150),
                allowNull: false
            },

            email: {
                type: Sequelize.STRING(150),
                allowNull: false,
                unique: true
            },

            password: {
                type: Sequelize.STRING(255),
                allowNull: false
            },

            phone: {
                type: Sequelize.STRING(30),
                allowNull: true
            },

            role: {
                type: Sequelize.ENUM(
                    "customer",
                    "admin",
                    "sales_agent",
                    "delivery_agent"
                ),
                allowNull: false,
                defaultValue: "customer"
            },

            isActive: {
                type: Sequelize.BOOLEAN,
                allowNull: false,
                defaultValue: true
            },

            createdAt: {
                type: Sequelize.DATE,
                allowNull: false
            },

            updatedAt: {
                type: Sequelize.DATE,
                allowNull: false
            }
        });
    },

    async down(queryInterface) {
        await queryInterface.dropTable("users");
    }
};