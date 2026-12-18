import { createOrder } from "../services/order.service.js";

export const createOrderController = async (req, res) => {
    try {
        const order = await createOrder(req.body);

        return res.status(201).json({
            success: true,
            message: "Order created successfully",
            data: order,
        });

    } catch (error) {
        console.error("Create order error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to create order",
        });
    }
};