const router = require("express").Router();
const {
  getDistricts,
  getDistrictById,
  updateDistrict,
  deleteDistrict,
  createDistrict,
} = require("../controllers/district.controller");

// CRUD (faqat token bilan)
router.post("/", createDistrict);
router.get("/", getDistricts);
router.get("/:id", getDistrictById);
router.put("/:id", updateDistrict);
router.delete("/:id", deleteDistrict);

module.exports = router;
