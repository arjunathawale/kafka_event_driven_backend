import { kafka } from "../config/kafka.js";

const producer = kafka.producer();

await producer.connect();

export async function createOrder(order) {
  console.log("Order Created");

  await producer.send({
    topic: "order.created",
    messages: [
      {
        key: order.orderId,
        value: JSON.stringify(order),
      },
    ],
  });

  console.log("Published order.created");
}