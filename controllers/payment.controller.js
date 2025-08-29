const pool = require("../config/db");
const config = require("config");

// 🔹 create
const addPayment = async (req, res) => {
  try {
    const { order_id, amount, payment_date, method } = req.body;

    const newPayment = await pool.query(
      `
      INSERT INTO payments ( order_id, amount, payment_date, method )
      VALUES ($1, $2, $3, $4) RETURNING *
      `,
      [ order_id, amount, payment_date, method ]
    );
    console.log(newPayment.rows);
    res.status(201).send({
      message: "New Payment added",
      data: newPayment.rows[0],
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: error });
  }
};

// 🔹 GET all
const getPayments = async (req, res) => {
  try {
    const Payments = await pool.query(`SELECT * FROM payments`);
    res.json(Payments.rows);
  } catch (err) {
    res.status(500).json({ message: "Error fetching Payments", error: err.message });
  }
};

// 🔹 GET by id
const getPaymentById = async (req, res) => {
  try {
    const { id } = req.params;
    const Payment = await pool.query(`SELECT * FROM payments WHERE id=$1`, [id]);

    if (!Payment.rows.length) return res.status(404).json({ message: "Payment not found" });

    res.json(Payment.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Error fetching Payment", error: err.message });
  }
};

// 🔹 UPDATE
const updatePayment = async (req, res) => {
  try {
    const { id } = req.params;
    const {  order_id, amount, payment_date, method } = req.body;

    const updated = await pool.query(
      `UPDATE payments SET  order_id = $1, amount = $2, payment_date = $3, method = $4 WHERE id=$5 RETURNING *`,
      [ order_id, amount, payment_date, method, id]
    );

    if (!updated.rows.length) return res.status(404).json({ message: "Payment not found" });

    res.json(updated.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Error updating Payment", error: err.message });
  }
};

// 🔹 DELETE
const deletePayment = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await pool.query(`DELETE FROM payments WHERE id=$1 RETURNING id`, [id]);

    if (!deleted.rows.length) return res.status(404).json({ message: "Payment not found" });

    res.json({ message: "Payment deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting Payment", error: err.message });
  }
};

module.exports = {
  addPayment,
  getPayments,
  getPaymentById,
  updatePayment,
  deletePayment
};
