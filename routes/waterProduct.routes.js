const router = require("express").Router();
const {
  addWaterProduct,
  getWaterProducts,
  getWaterProductById,
  updateWaterProduct,
  deleteWaterProduct
} = require("../controllers/waterProduct.controller");

router.post("/", addWaterProduct);
router.get("/", getWaterProducts);
router.get("/:id", getWaterProductById);
router.put("/:id", updateWaterProduct);
router.delete("/:id", deleteWaterProduct);

module.exports = router;
