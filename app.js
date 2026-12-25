import { createOrder } from "./producer/order.js";
(async ()=> {
    await createOrder({
        orderId: "ORD1001",
        userId: "USR10",
        productId: "PR100",
        quantity: 2,
    });
})()