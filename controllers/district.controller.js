const pool = require("../config/db");
const config = require("config");

// 🔹 CREATE
const createDistrict = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }

    const newDistrict = await pool.query(
      `INSERT INTO district (name) VALUES ($1) RETURNING id, name`,
      [name]
    );

    res.status(201).json(newDistrict.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Error creating District", error: err.message });
  }
};


// 🔹 GET all
const getDistricts = async (req, res) => {
  try {
    const Districts = await pool.query(`SELECT id, name FROM district`);
    res.json(Districts.rows);
  } catch (err) {
    res.status(500).json({ message: "Error fetching Districts", error: err.message });
  }
};

// 🔹 GET by id
const getDistrictById = async (req, res) => {
  try {
    const { id } = req.params;
    const District = await pool.query(`SELECT id, name FROM district WHERE id=$1`, [id]);

    if (!District.rows.length) return res.status(404).json({ message: "District not found" });

    res.json(District.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Error fetching District", error: err.message });
  }
};

// 🔹 UPDATE
const updateDistrict = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const updated = await pool.query(
      `UPDATE district SET name=$1 WHERE id=$2 RETURNING id, name`,
      [name, id]
    );

    if (!updated.rows.length) return res.status(404).json({ message: "District not found" });

    res.json(updated.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Error updating District", error: err.message });
  }
};

// 🔹 DELETE
const deleteDistrict = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await pool.query(`DELETE FROM district WHERE id=$1 RETURNING id`, [id]);

    if (!deleted.rows.length) return res.status(404).json({ message: "District not found" });

    res.json({ message: "District deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting District", error: err.message });
  }
};

module.exports = {
  createDistrict,
  getDistricts,
  getDistrictById,
  updateDistrict,
  deleteDistrict
};
