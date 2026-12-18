import { producer } from "../config/kafka.js";

export const publishOrder = async (order) => {
    await producer.send({
        topic: "orders",

        messages: [
            {
                key: order.orderId,
                value: JSON.stringify({
                    event: "ORDER_CREATED",
                    data: order,
                    timestamp: new Date().toISOString(),
                }),
            },
        ],
    });

    console.log("Order event published:", order.orderId);
};