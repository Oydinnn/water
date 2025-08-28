const router = require("express").Router();
const auth = require("../middleware/auth");
const {
  registerCustomer,
  loginCustomer,
  getCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer
} = require("../controllers/customer.controller");

// Auth
router.post("/register", registerCustomer);
router.post("/login", loginCustomer);

// CRUD (faqat token bilan)
router.get("/", auth, getCustomers);
router.get("/:id", auth, getCustomerById);
router.put("/:id", auth, updateCustomer);
router.delete("/:id", auth, deleteCustomer);

module.exports = router;
