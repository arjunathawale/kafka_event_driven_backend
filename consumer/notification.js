import { kafka } from "../config/kafka.js";

const consumer = kafka.consumer({
  groupId: "notification-group",
});

await consumer.connect();

await consumer.subscribe({
  topic: "payment.success",
});

await consumer.run({
  eachMessage: async ({ message }) => {
    const order = JSON.parse(message.value.toString());

    console.log(`Sending Email for ${order.orderId}`);

    console.log(`Sending SMS`);

    console.log(`Sending Push Notification`);
  },
});
