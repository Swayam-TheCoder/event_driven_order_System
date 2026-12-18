import { consumer } from "../config/kafka.js";

const emailConsumer = consumer("email-service-group");

const startEmailConsumer = async () => {
    try {
        await emailConsumer.connect();

        console.log("Email Consumer connected");

        await emailConsumer.subscribe({
            topic: "orders",
            fromBeginning: true,
        });

        await emailConsumer.run({
            eachMessage: async ({ topic, partition, message }) => {
                const event = JSON.parse(message.value.toString());

                console.log("\nNew Order Event Received");

                console.log("Topic:", topic);
                console.log("Partition:", partition);
                console.log("Offset:", message.offset);

                if (event.event === "ORDER_CREATED") {
                    const order = event.data;

                    console.log("Sending confirmation email...");
                    console.log("User ID:", order.userId);
                    console.log("Product:", order.product);

                    console.log("Email sent successfully!");
                }
            },
        });

    } catch (error) {
        console.error("Email Consumer Error:", error);
    }
};

startEmailConsumer();