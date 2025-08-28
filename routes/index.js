const router = require("express").Router();
const customerRouter = require("./customer.routes");

router.use("/customer", customerRouter);


module.exports = router;