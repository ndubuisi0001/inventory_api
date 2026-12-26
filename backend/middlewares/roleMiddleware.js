const ROLE_PERMISSIONS = {
    customer: ["view_products", "place_orders"],
    admin: ["manage_everything"],
    sales_agent: ["manage_orders"],
    delivery_agent: ["manage_deliveries"],
    customer: [
    "view_products",
    "place_orders",
    "products:read"
],

admin: ["manage_everything"],

admin: ["manage_everything"],

sales_agent: [
    "manage_orders",
    "products:read",
    "customers:read"
],

delivery_agent: [
    "manage_deliveries"
]
};

const authorizePermission = (requiredPermission) => {
    return (req, res, next) => {

        // Check authentication
        if (!req.user) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }
        const userRole = req.user.role;

const permissions = ROLE_PERMISSIONS[userRole];
if (
    !permissions ||
    (!permissions.includes(requiredPermission) &&
     !permissions.includes("manage_everything"))
) {
    return res.status(403).json({
        message: "You do not have permission"
    });
}

        next();
    };
};

module.exports = authorizePermission;