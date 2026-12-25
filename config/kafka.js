import { Kafka } from "kafkajs";

export const kafka = new Kafka({
    clientId: "e-commerce",
    brokers: ["localhost:9092"],
});
