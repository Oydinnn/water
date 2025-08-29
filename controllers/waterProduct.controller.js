const pool = require("../config/db");
const config = require("config");

// 🔹 create
const addWaterProduct = async (req, res) => {
  try {
    const { name, volume_litres, price} = req.body;

    const newWaterProduct = await pool.query(
      `
      INSERT INTO water_products ( name, volume_litres, price)
      VALUES ($1, $2, $3) RETURNING *
      `,
      [ name, volume_litres, price]
    );
    console.log(newWaterProduct.rows);
    res.status(201).send({
      message: "New WaterProduct added",
      data: newWaterProduct.rows[0],
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: error });
  }
};

// 🔹 GET all
const getWaterProducts = async (req, res) => {
  try {
    const WaterProducts = await pool.query(`SELECT * FROM water_products`);
    res.json(WaterProducts.rows);
  } catch (err) {
    res.status(500).json({ message: "Error fetching WaterProducts", error: err.message });
  }
};

// 🔹 GET by id
const getWaterProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const WaterProduct = await pool.query(`SELECT * FROM water_products WHERE id=$1`, [id]);

    if (!WaterProduct.rows.length) return res.status(404).json({ message: "WaterProduct not found" });

    res.json(WaterProduct.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Error fetching WaterProduct", error: err.message });
  }
};

// 🔹 UPDATE
const updateWaterProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const {  name, volume_litres, price } = req.body;

    const updated = await pool.query(
      `UPDATE water_products SET  name = $1, volume_litres = $2, price = $3 WHERE id=$4 RETURNING *`,
      [ name, volume_litres, price, id]
    );

    if (!updated.rows.length) return res.status(404).json({ message: "WaterProduct not found" });

    res.json(updated.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Error updating WaterProduct", error: err.message });
  }
};

// 🔹 DELETE
const deleteWaterProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await pool.query(`DELETE FROM water_products WHERE id=$1 RETURNING id`, [id]);

    if (!deleted.rows.length) return res.status(404).json({ message: "WaterProduct not found" });

    res.json({ message: "WaterProduct deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting WaterProduct", error: err.message });
  }
};

module.exports = {
  addWaterProduct,
  getWaterProducts,
  getWaterProductById,
  updateWaterProduct,
  deleteWaterProduct
};
