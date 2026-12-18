
import { consumer } from "../config/kafka.js";

const analyticsConsumer = consumer("analytics-service-group");

let totalOrders = 0;
let totalQuantity = 0;

const startAnalyticsConsumer = async () => {
    try {
        await analyticsConsumer.connect();

        console.log("Analytics Consumer connected");

        await analyticsConsumer.subscribe({
            topic: "orders",
            fromBeginning: true,
        });

        await analyticsConsumer.run({
            eachMessage: async ({ topic, partition, message }) => {
                const event = JSON.parse(message.value.toString());

                if (event.event === "ORDER_CREATED") {
                    const order = event.data;

                    totalOrders++;
                    totalQuantity += order.quantity;

                    console.log("\nAnalytics Updated");

                    console.log("Topic:", topic);
                    console.log("Partition:", partition);
                    console.log("Order ID:", order.orderId);
                    console.log("Total Orders:", totalOrders);
                    console.log("Total Quantity:", totalQuantity);
                }
            },
        });

    } catch (error) {
        console.error("Analytics Consumer Error:", error);
    }
};

startAnalyticsConsumer();
