const router = require("express").Router();
const customerRouter = require("./customer.routes");
const addressRouter = require("./address.routes");
const districtRouter = require("./district.routers");
const deliveryStaffRouter = require("./deliveryStaff.routes");
const orderRouter = require("./order.routes");
const paymentRouter = require("./payment.routes");
const orderItemRouter = require("./orderItem.routes");
const waterProductRouter = require("./waterProduct.routes");


router.use("/customer", customerRouter);
router.use("/address", addressRouter);
router.use("/district", districtRouter);
router.use("/delivery_staff", deliveryStaffRouter);
router.use("/order", orderRouter);
router.use("/payment", paymentRouter);
router.use("/orderItem", orderItemRouter);
router.use("/waterProduct", waterProductRouter);



module.exports = router;