const router = require("express").Router();
const {
  addDeliveryStaff,
  getDeliveryStaffs,
  getDeliveryStaffById,
  updateDeliveryStaff,
  deleteDeliveryStaff
} = require("../controllers/deliveryStaff.controller");

router.post("/", addDeliveryStaff);
router.get("/", getDeliveryStaffs);
router.get("/:id", getDeliveryStaffById);
router.put("/:id", updateDeliveryStaff);
router.delete("/:id", deleteDeliveryStaff);

module.exports = router;
