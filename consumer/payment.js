import { kafka } from "../config/kafka.js";

const consumer = kafka.consumer({
  groupId: "payment-group",
});

const producer = kafka.producer();

await consumer.connect();
await producer.connect();

await consumer.subscribe({
  topic: "inventory.reserved",
});

await consumer.run({
  eachMessage: async ({ message }) => {
    const order = JSON.parse(message.value.toString());

    console.log("Processing Payment");

    await producer.send({
      topic: "payment.success",
      messages: [
        {
          key: order.orderId,
          value: JSON.stringify({
            ...order,
            paymentId: "PAY10001",
            paymentStatus: "SUCCESS",
          }),
        },
      ],
    });

    console.log("Payment Successful");
  },
});
