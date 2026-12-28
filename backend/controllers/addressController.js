const { Address } = require("../models");

// CREATE ADDRESS
const createAddress = async (req, res) => {
    try {
        const {
            addressLine,
            city,
            state,
            country,
            postalCode,
            isDefault
        } = req.body;

        const address = await Address.create({
            userId: req.user.id,
            addressLine,
            city,
            state,
            country,
            postalCode,
            isDefault
        });

        res.status(201).json({
            message: "Address created successfully",
            address
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create address",
            error: error.message
        });
    }
};
// GET MY ADDRESSES
const getMyAddresses = async (req, res) => {
    try {
        const addresses = await Address.findAll({
            where: {
                userId: req.user.id
            }
        });

        res.status(200).json({
            message: "Addresses retrieved successfully",
            count: addresses.length,
            addresses
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve addresses",
            error: error.message
        });
    }
};
// GET ADDRESS BY ID
const getAddressById = async (req, res) => {
    try {
        const { id } = req.params;

        const address = await Address.findOne({
            where: {
                id: id,
                userId: req.user.id
            }
        });

        if (!address) {
            return res.status(404).json({
                message: "Address not found"
            });
        }

        res.status(200).json({
            message: "Address retrieved successfully",
            address
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve address",
            error: error.message
        });
    }
};
// UPDATE ADDRESS
const updateAddress = async (req, res) => {
    try {
        const { id } = req.params;

        const address = await Address.findOne({
            where: {
                id: id,
                userId: req.user.id
            }
        });

        if (!address) {
            return res.status(404).json({
                message: "Address not found"
            });
        }

        const {
            addressLine,
            city,
            state,
            country,
            postalCode,
            isDefault
        } = req.body;

        const updates = {};

        if (addressLine !== undefined) updates.addressLine = addressLine;
        if (city !== undefined) updates.city = city;
        if (state !== undefined) updates.state = state;
        if (country !== undefined) updates.country = country;
        if (postalCode !== undefined) updates.postalCode = postalCode;
        if (isDefault !== undefined) updates.isDefault = isDefault;

        await address.update(updates);

        res.status(200).json({
            message: "Address updated successfully",
            address
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update address",
            error: error.message
        });
    }
};
// DELETE ADDRESS
const deleteAddress = async (req, res) => {
    try {
        const { id } = req.params;

        const address = await Address.findOne({
            where: {
                id: id,
                userId: req.user.id
            }
        });

        if (!address) {
            return res.status(404).json({
                message: "Address not found"
            });
        }

        await address.destroy();

        res.status(200).json({
            message: "Address deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete address",
            error: error.message
        });
    }
};

module.exports = {
    createAddress,getMyAddresses,getAddressById,updateAddress,deleteAddress
};