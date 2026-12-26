const express = require("express");
const router = express.Router();
const protect = require("../middlewares/authMiddleware");
const authorizePermission = require("../middlewares/roleMiddleware");

const { createCustomer, getAllCustomers, getCustomerById, updateCustomer, deleteCustomer} = require("../controllers/customerController");

router.post(
    "/",
    protect,
    authorizePermission("customers:create"),
    createCustomer
);

router.get(
    "/",
    protect,
    authorizePermission("customers:read"),
    getAllCustomers
);

router.get(
    "/:id",
    protect,
    authorizePermission("customers:read"),
    getCustomerById
);

router.put(
    "/:id",
    protect,
    authorizePermission("customers:update"),
    updateCustomer
);

router.delete(
    "/:id",
    protect,
    authorizePermission("customers:delete"),
    deleteCustomer
);

module.exports = router;