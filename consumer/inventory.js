import { kafka } from "../config/kafka.js";

const consumer = kafka.consumer({
  groupId: "inventory-group",
});

const producer = kafka.producer();

await consumer.connect();
await producer.connect();

await consumer.subscribe({
  topic: "order.created",
});

await consumer.run({
  eachMessage: async ({ message }) => {
    const order = JSON.parse(message.value.toString());

    console.log("Inventory Checking", order.orderId);

    await producer.send({
      topic: "inventory.reserved",
      messages: [
        {
          key: order.orderId,
          value: JSON.stringify({
            ...order,
            status: "RESERVED",
          }),
        },
      ],
    });

    console.log("Inventory Reserved");
  },
});
