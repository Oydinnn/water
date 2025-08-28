const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const config = require("config");
const { registerSchema, loginSchema } = require("../validation/customer.validation");

// 🔹 REGISTER
const registerCustomer = async (req, res) => {
  try {
    const { error } = registerSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const { name, phone, email, password } = req.body;

    const exist = await pool.query(`SELECT * FROM customers WHERE email=$1`, [email]);
    if (exist.rows.length) return res.status(400).json({ message: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newCustomer = await pool.query(
      `INSERT INTO customers (name, phone, email, password) VALUES ($1, $2, $3, $4) RETURNING id, name, phone, email`,
      [name, phone, email, hashedPassword]
    );

    res.status(201).json(newCustomer.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Error registering customer", error: err.message });
  }
};

// 🔹 LOGIN
const loginCustomer = async (req, res) => {
  try {
    const { error } = loginSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const { email, password } = req.body;
    const user = await pool.query(`SELECT * FROM customers WHERE email=$1`, [email]);

    if (!user.rows.length) return res.status(400).json({ message: "Invalid email or password" });

    const validPass = await bcrypt.compare(password, user.rows[0].password);
    if (!validPass) return res.status(400).json({ message: "Invalid email or password" });

    // ✅ JWT token configdan olinadi
    const token = jwt.sign(
      { id: user.rows[0].id, email: user.rows[0].email },
      config.get("jwtSecret"),
      { expiresIn: "1h" }
    );

    res.json({ message: "Login successful", token });
  } catch (err) {
    res.status(500).json({ message: "Error logging in", error: err.message });
  }
};

// 🔹 GET all
const getCustomers = async (req, res) => {
  try {
    const customers = await pool.query(`SELECT id, name, phone, email FROM customers`);
    res.json(customers.rows);
  } catch (err) {
    res.status(500).json({ message: "Error fetching customers", error: err.message });
  }
};

// 🔹 GET by id
const getCustomerById = async (req, res) => {
  try {
    const { id } = req.params;
    const customer = await pool.query(`SELECT id, name, phone, email FROM customers WHERE id=$1`, [id]);

    if (!customer.rows.length) return res.status(404).json({ message: "Customer not found" });

    res.json(customer.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Error fetching customer", error: err.message });
  }
};

// 🔹 UPDATE
const updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, phone, email, password } = req.body;

    let hashedPassword = null;
    if (password) hashedPassword = await bcrypt.hash(password, 10);

    const updated = await pool.query(
      `UPDATE customers SET name=$1, phone=$2, email=$3, password=COALESCE($4, password) WHERE id=$5 RETURNING id, name, phone, email`,
      [name, phone, email, hashedPassword, id]
    );

    if (!updated.rows.length) return res.status(404).json({ message: "Customer not found" });

    res.json(updated.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Error updating customer", error: err.message });
  }
};

// 🔹 DELETE
const deleteCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await pool.query(`DELETE FROM customers WHERE id=$1 RETURNING id`, [id]);

    if (!deleted.rows.length) return res.status(404).json({ message: "Customer not found" });

    res.json({ message: "Customer deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting customer", error: err.message });
  }
};

module.exports = {
  registerCustomer,
  loginCustomer,
  getCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer
};
