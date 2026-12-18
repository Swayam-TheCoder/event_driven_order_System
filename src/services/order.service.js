import { publishOrder } from "../producers/order.producer.js";

export const createOrder = async (orderData) => {
    const order = {
        orderId: crypto.randomUUID(),
        userId: orderData.userId,
        product: orderData.product,
        quantity: orderData.quantity,
        status: "CREATED",
        createdAt: new Date().toISOString(),
    };

    await publishOrder(order);

    return order;
};