
import { consumer } from "../config/kafka.js";

const inventoryConsumer = consumer("inventory-service-group");

const startInventoryConsumer = async () => {
    try {
        await inventoryConsumer.connect();

        console.log("Inventory Consumer connected");

        await inventoryConsumer.subscribe({
            topic: "orders",
            fromBeginning: true,
        });

        await inventoryConsumer.run({
            eachMessage: async ({ topic, partition, message }) => {
                const event = JSON.parse(message.value.toString());

                console.log("\nInventory Event Received");

                console.log("Topic:", topic);
                console.log("Partition:", partition);
                console.log("Offset:", message.offset);

                if (event.event === "ORDER_CREATED") {
                    const order = event.data;

                    console.log("\nUpdating Inventory...");

                    console.log("Product:", order.product);
                    console.log("Quantity to deduct:", order.quantity);

                    // Simulating inventory update
                    console.log("Inventory updated successfully!");
                }
            },
        });

    } catch (error) {
        console.error("Inventory Consumer Error:", error);
    }
};

startInventoryConsumer();
