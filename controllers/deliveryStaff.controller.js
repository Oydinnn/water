const pool = require("../config/db");
const config = require("config");

// 🔹 create
const addDeliveryStaff = async (req, res) => {
  try {
    const { name, phone, vehicle_number, district_id } = req.body;

    const newDeliveryStaff = await pool.query(
      `
      INSERT INTO delivery_staff (name, phone, vehicle_number, district_id)
      VALUES ($1, $2, $3, $4) RETURNING *
      `,
      [name, phone, vehicle_number, district_id]
    );
    console.log(newDeliveryStaff.rows);
    res.status(201).send({
      message: "New DeliveryStaff added",
      data: newDeliveryStaff.rows[0],
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: error });
  }
};

// 🔹 GET all
const getDeliveryStaffs = async (req, res) => {
  try {
    const DeliveryStaffs = await pool.query(`SELECT * FROM delivery_staff`);
    res.json(DeliveryStaffs.rows);
  } catch (err) {
    res.status(500).json({ message: "Error fetching DeliveryStaffs", error: err.message });
  }
};

// 🔹 GET by id
const getDeliveryStaffById = async (req, res) => {
  try {
    const { id } = req.params;
    const DeliveryStaff = await pool.query(`SELECT * FROM delivery_staff WHERE id=$1`, [id]);

    if (!DeliveryStaff.rows.length) return res.status(404).json({ message: "DeliveryStaff not found" });

    res.json(DeliveryStaff.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Error fetching DeliveryStaff", error: err.message });
  }
};

// 🔹 UPDATE
const updateDeliveryStaff = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, phone, vehicle_number, district_id } = req.body;

    const updated = await pool.query(
      `UPDATE delivery_staff SET name=$1, phone=$2, vehicle_number=$3, district_id = $4 WHERE id=$5 RETURNING *`,
      [name, phone, vehicle_number, district_id, id]
    );

    if (!updated.rows.length) return res.status(404).json({ message: "DeliveryStaff not found" });

    res.json(updated.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Error updating DeliveryStaff", error: err.message });
  }
};

// 🔹 DELETE
const deleteDeliveryStaff = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await pool.query(`DELETE FROM delivery_staff WHERE id=$1 RETURNING id`, [id]);

    if (!deleted.rows.length) return res.status(404).json({ message: "DeliveryStaff not found" });

    res.json({ message: "DeliveryStaff deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting DeliveryStaff", error: err.message });
  }
};

module.exports = {
  addDeliveryStaff,
  getDeliveryStaffs,
  getDeliveryStaffById,
  updateDeliveryStaff,
  deleteDeliveryStaff
};
