import { kafka } from "../config/kafka.js";

const consumer = kafka.consumer({
  groupId: "analytics-group",
});

await consumer.connect();

await consumer.subscribe({
  topic: "payment.success",
});

await consumer.run({
  eachMessage: async ({ message }) => {
    const order = JSON.parse(message.value.toString());

    console.log("Saving Analytics");

    console.log({
      revenue: order.quantity,
      orderId: order.orderId,
    });
  },
});
