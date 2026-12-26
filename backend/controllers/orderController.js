const { Customer, Product, Order, OrderItem } = require("../models");
const sequelize = require("../config/database");

const createOrder = async (req, res) => {
    let transaction;

    try {
        const { customerId, items } = req.body;

        // Validate request
        if (!customerId || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                message: "Customer ID and at least one order item are required"
            });
        }

        // Start transaction
        transaction = await sequelize.transaction();

        // Find active customer
        const customer = await Customer.findOne({
            where: {
                id: customerId,
                isActive: true
            },
            transaction
        });

        if (!customer) {
            const error = new Error("Customer not found or inactive");
            error.statusCode = 404;
            throw error;
        }

        // Validate products and quantities
        const validatedItems = [];

        for (const item of items) {
            if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
                const error = new Error("Product quantity must be a positive integer");
                error.statusCode = 400;
                throw error;
            }

            const product = await Product.findOne({
                where: {
                    id: item.productId,
                    isActive: true
                },
                transaction,
                lock: transaction.LOCK.UPDATE
            });

            if (!product) {
                const error = new Error(`Product ${item.productId} not found or inactive`);
                error.statusCode = 404;
                throw error;
            }

            if (product.stock < item.quantity) {
                const error = new Error(`Insufficient stock for ${product.name}`);
                error.statusCode = 400;
                throw error;
            }

            validatedItems.push({
                product,
                quantity: item.quantity,
                unitPrice: Number(product.price)
            });
        }

        // Calculate total amount
        const totalAmount = validatedItems.reduce((total, item) => {
            return total + (item.unitPrice * item.quantity);
        }, 0);

        // Create order
        const order = await Order.create({
            customerId,
            totalAmount
        }, { transaction });

        // Create order items
        const orderItems = validatedItems.map(item => ({
            orderId: order.id,
            productId: item.product.id,
            quantity: item.quantity,
            unitPrice: item.unitPrice
        }));

        await OrderItem.bulkCreate(orderItems, { transaction });

        // Deduct product stock
        for (const item of validatedItems) {
            await item.product.update({
                stock: item.product.stock - item.quantity
            }, { transaction });
        }

        // Commit transaction
        await transaction.commit();

        // Send successful response
        return res.status(201).json({
            message: "Order created successfully",
            order: {
                id: order.id,
                customerId: order.customerId,
                totalAmount: order.totalAmount,
                status: order.status
            },
            items: orderItems
        });

    } catch (error) {
        if (transaction && !transaction.finished) {
            await transaction.rollback();
        }

        return res.status(error.statusCode || 500).json({
            message: "Failed to create order",
            error: error.message
        });
    }
};

module.exports = { createOrder };