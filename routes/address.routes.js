const router = require("express").Router();
const {
  createAddress,
  getAddress,
  getAddressById,
  updateAddress,
  deleteAddress
} = require("../controllers/address.controller");



// CRUD (faqat token bilan)
router.post("/", createAddress);
router.get("/", getAddress);
router.get("/:id", getAddressById);
router.put("/:id", updateAddress);
router.delete("/:id", deleteAddress);

module.exports = router;
