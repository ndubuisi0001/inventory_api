const Product = require("./Product");
const Customer = require("./Customer");
const Order = require("./Order");
const OrderItem = require("./OrderItem");
const User = require("./User");
const Address = require("./Address");
const Category = require("./category");
Customer.hasMany(Order, {
    foreignKey: "customerId"
});

Order.belongsTo(Customer, {
    foreignKey: "customerId"
});
Order.hasMany(OrderItem, {
    foreignKey: "orderId"
});

OrderItem.belongsTo(Order, {
    foreignKey: "orderId"
});
Product.hasMany(OrderItem, {
    foreignKey: "productId"
});

OrderItem.belongsTo(Product, {
    foreignKey: "productId"
});
Category.hasMany(Product, {
    foreignKey: "categoryId"
});

Product.belongsTo(Category, {
    foreignKey: "categoryId"
});
User.hasMany(Address, {
    foreignKey: "userId",
    onDelete: "CASCADE"
});

Address.belongsTo(User, {
    foreignKey: "userId"
});
module.exports = {
    Product,
    Customer,
    Order,
    OrderItem,
    User,
    Address,
    Category
};