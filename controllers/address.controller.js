const pool = require("../config/db");
const config = require("config");
// commonJS
// const DeviceDetector = require('node-device-detector');
// const DeviceHelper = require('node-device-detector/helper');


// const detector = new DeviceDetector({
//   clientIndexes: true,
//   deviceIndexes: true,
//   osIndexes: true,
//   deviceAliasCode: false,
//   deviceTrusted: false,
//   deviceInfo: false,
//   maxUserAgentSize: 500,
// });

// 🔹 CREATE
const createAddress = async (req, res) => {
  try {
    const { name, address, location, customer_id, district_id } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }

    const newAddress = await pool.query(
      `INSERT INTO address (name, address, location, customer_id, district_id) VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [name, address, location, customer_id, district_id]
    );

    res.status(201).json(newAddress.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Error creating Address", error: err.message });
  }
};


// 🔹 GET all
const getAddress = async (req, res) => {
  try {
    console.log(req.headers);
    // const userAgent = req.headers["user-agent"];  
    // console.log(userAgent);

    // const result = detector.detect(userAgent)
    // console.log(result);

    // console.log(DeviceHelper.isIOS(result));
    // console.log(DeviceHelper.isMobile(result));
    // console.log(DeviceHelper.isBrauzer(result));
    // console.log(DeviceHelper.isIOS(result));

    const Address = await pool.query(`SELECT * FROM address`);
    res.json(Address.rows);
  } catch (err) {
    res.status(500).json({ message: "Error fetching Address", error: err.message });
  }
};

// 🔹 GET by id
const getAddressById = async (req, res) => {
  try {
    const { id } = req.params;
    const Address = await pool.query(`SELECT * FROM address WHERE id=$1`, [id]);

    if (!Address.rows.length) return res.status(404).json({ message: "Address not found" });

    res.json(Address.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Error fetching Address", error: err.message });
  }
};

// 🔹 UPDATE
const updateAddress = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, address, location } = req.body;

    const updated = await pool.query(
      `UPDATE address SET name=$1, address=$2, location=$3  WHERE id=$4 RETURNING *`,
      [name, address, location, id]
    );

    if (!updated.rows.length) return res.status(404).json({ message: "Address not found" });

    res.json(updated.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Error updating Address", error: err.message });
  }
};

// 🔹 DELETE
const deleteAddress = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await pool.query(`DELETE FROM address WHERE id=$1 RETURNING id`, [id]);

    if (!deleted.rows.length) return res.status(404).json({ message: "Address not found" });

    res.json({ message: "Address deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting Address", error: err.message });
  }
};

module.exports = {
  createAddress,
  getAddress,
  getAddressById,
  updateAddress,
  deleteAddress
};
