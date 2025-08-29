const router = require("express").Router();
const customerRouter = require("./customer.routes");
const addressRouter = require("./address.routes");
const districtRouter = require("./district.routers");
const deliveryStaffRouter = require("./deliveryStaff.routes");

router.use("/customer", customerRouter);
router.use("/address", addressRouter);
router.use("/district", districtRouter);
router.use("/delivery_staff", deliveryStaffRouter);


module.exports = router;