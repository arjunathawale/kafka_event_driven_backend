import { kafka } from "../config/kafka.js";

const consumer = kafka.consumer({
  groupId: "order-group",
});

await consumer.connect();

await consumer.subscribe({
  topic: "payment.success",
});

await consumer.run({
  eachMessage: async ({ message }) => {
    const order = JSON.parse(message.value.toString());

    console.log("Updating Order");

    // Update DB

    console.log({
      orderId: order.orderId,
      status: "CONFIRMED",
    });
  },
});
