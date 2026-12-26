const express = require("express");
const router = express.Router();
const protect = require("../middlewares/authMiddleware");
const authorizePermission = require("../middlewares/roleMiddleware");

const { createProduct, getAllProducts, getProductById, updateProduct,deleteProduct } = require("../controllers/productController");

router.post(
    "/",
    protect,
    authorizePermission("products:create"),
    createProduct
);

router.get("/", getAllProducts);

router.get("/:id", getProductById);

router.put(
    "/:id",
    protect,
    authorizePermission("products:update"),
    updateProduct
);

router.delete(
    "/:id",
    protect,
    authorizePermission("products:delete"),
    deleteProduct
);

module.exports = router;