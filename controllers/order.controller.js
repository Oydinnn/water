const pool = require("../config/db");
const config = require("config");

// 🔹 create
const addOrder = async (req, res) => {
  try {
    const { customer_id, delivery_staff_id, order_date, status} = req.body;

    const newOrder = await pool.query(
      `
      INSERT INTO orders (customer_id, delivery_staff_id, order_date, status)
      VALUES ($1, $2, $3, $4) RETURNING *
      `,
      [customer_id, delivery_staff_id, order_date, status]
    );
    console.log(newOrder.rows);
    res.status(201).send({
      message: "New Order added",
      data: newOrder.rows[0],
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: error });
  }
};

// 🔹 GET all
const getOrders = async (req, res) => {
  try {
    const Orders = await pool.query(`SELECT * FROM orders`);
    res.json(Orders.rows);
  } catch (err) {
    res.status(500).json({ message: "Error fetching Orders", error: err.message });
  }
};

// 🔹 GET by id
const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const Order = await pool.query(`SELECT * FROM orders WHERE id=$1`, [id]);

    if (!Order.rows.length) return res.status(404).json({ message: "Order not found" });

    res.json(Order.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Error fetching Order", error: err.message });
  }
};

// 🔹 UPDATE
const updateOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { customer_id, delivery_staff_id, order_date, status } = req.body;

    const updated = await pool.query(
      `UPDATE orders SET customer_id = $1, delivery_staff_id = $2, order_date = $3, status = $4 WHERE id=$5 RETURNING *`,
      [customer_id, delivery_staff_id, order_date, status, id]
    );

    if (!updated.rows.length) return res.status(404).json({ message: "Order not found" });

    res.json(updated.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Error updating Order", error: err.message });
  }
};

// 🔹 DELETE
const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await pool.query(`DELETE FROM orders WHERE id=$1 RETURNING id`, [id]);

    if (!deleted.rows.length) return res.status(404).json({ message: "Order not found" });

    res.json({ message: "Order deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting Order", error: err.message });
  }
};

module.exports = {
  addOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder
};
