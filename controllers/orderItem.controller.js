const pool = require("../config/db");
const config = require("config");

// 🔹 create
const addOrderItem = async (req, res) => {
  try {
    const { order_id, product_id, quantity, total_price} = req.body;

    const newOrderItem = await pool.query(
      `
      INSERT INTO order_items ( order_id, product_id, quantity, total_price)
      VALUES ($1, $2, $3, $4) RETURNING *
      `,
      [ order_id, product_id, quantity, total_price]
    );
    console.log(newOrderItem.rows);
    res.status(201).send({
      message: "New OrderItem added",
      data: newOrderItem.rows[0],
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: error });
  }
};

// 🔹 GET all
const getOrderItems = async (req, res) => {
  try {
    const OrderItems = await pool.query(`SELECT * FROM order_items`);
    res.json(OrderItems.rows);
  } catch (err) {
    res.status(500).json({ message: "Error fetching OrderItems", error: err.message });
  }
};

// 🔹 GET by id
const getOrderItemById = async (req, res) => {
  try {
    const { id } = req.params;
    const OrderItem = await pool.query(`SELECT * FROM order_items WHERE id=$1`, [id]);

    if (!OrderItem.rows.length) return res.status(404).json({ message: "OrderItem not found" });

    res.json(OrderItem.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Error fetching OrderItem", error: err.message });
  }
};

// 🔹 UPDATE
const updateOrderItem = async (req, res) => {
  try {
    const { id } = req.params;
    const {  order_id, product_id, quantity, total_price } = req.body;

    const updated = await pool.query(
      `UPDATE order_items SET order_id = $1, product_id = $2, quantity = $3, total_price = $4 WHERE id=$5 RETURNING *`,
      [ order_id, product_id, quantity, total_price, id]
    );

    if (!updated.rows.length) return res.status(404).json({ message: "OrderItem not found" });

    res.json(updated.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Error updating OrderItem", error: err.message });
  }
};

// 🔹 DELETE
const deleteOrderItem = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await pool.query(`DELETE FROM order_items WHERE id=$1 RETURNING id`, [id]);

    if (!deleted.rows.length) return res.status(404).json({ message: "OrderItem not found" });

    res.json({ message: "OrderItem deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting OrderItem", error: err.message });
  }
};

module.exports = {
  addOrderItem,
  getOrderItems,
  getOrderItemById,
  updateOrderItem,
  deleteOrderItem
};
