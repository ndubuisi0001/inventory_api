"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("addresses", {
            id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                autoIncrement: true,
                primaryKey: true
            },

            userId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: "users",
                    key: "id"
                },
                onUpdate: "CASCADE",
                onDelete: "CASCADE"
            },

            addressLine: {
                type: Sequelize.STRING(255),
                allowNull: false
            },

            city: {
                type: Sequelize.STRING(100),
                allowNull: false
            },

            state: {
                type: Sequelize.STRING(100),
                allowNull: false
            },

            country: {
                type: Sequelize.STRING(100),
                allowNull: false
            },

            postalCode: {
                type: Sequelize.STRING(20),
                allowNull: true
            },

            isDefault: {
                type: Sequelize.BOOLEAN,
                allowNull: false,
                defaultValue: false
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
        await queryInterface.dropTable("addresses");
    }
};