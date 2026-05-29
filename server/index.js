require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const cloudinary = require("cloudinary").v2;
const multer = require("multer");

const app = express();
const PORT = process.env.PORT || 5000;

const axios = require("axios");

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// POSTGRES CONNECTION
const db = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

db.connect()
  .then(() => console.log("Connected to PostgreSQL DB"))
  .catch((err) => console.log("DB connection error:", err));

// CLOUDINARY CONFIG
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// MULTER (memory storage for image upload)
const storage = multer.memoryStorage();
const upload = multer({ storage });

/* =========================
   PRODUCTS API
========================= */

// GET ALL PRODUCTS
app.get("/products", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM products ORDER BY id DESC");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CREATE PRODUCT
app.post("/products", async (req, res) => {
  try {
    const { name, category, image, description } = req.body;

    const result = await db.query(
      `INSERT INTO products (name, category, image, description)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name, category, image, description]
    );

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE PRODUCT
app.put("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, image, description } = req.body;

    const result = await db.query(
      `UPDATE products 
       SET name=$1, category=$2, image=$3, description=$4
       WHERE id=$5
       RETURNING *`,
      [name, category, image, description, id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE PRODUCT
app.delete("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM products WHERE id=$1", [id]);

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
/* =========================
   ORDERS API
========================= */

// GET ALL ORDERS
app.get("/orders", async (req, res) => {
  try {
    const result = await db.query(
      "SELECT * FROM orders ORDER BY id DESC"
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CREATE ORDER
app.post("/orders", async (req, res) => {
  try {
    const {
      customer_name,
      phone,
      product_name,
      product_image,
    } = req.body;

    const result = await db.query(
      `INSERT INTO orders
      (customer_name, phone, product_name, product_image)
      VALUES ($1, $2, $3, $4)
      RETURNING *`,
      [
        customer_name,
        phone,
        product_name,
        product_image,
      ]
    );

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
/* =========================
   IMAGE UPLOAD (CLOUDINARY)
========================= */

app.post("/upload", upload.single("image"), async (req, res) => {
  try {
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream((error, result) => {
          if (error) reject(error);
          else resolve(result);
        })
        .end(req.file.buffer);
    });

    res.json({ url: result.secure_url });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// CREATE ADMIN
app.post("/create-admin", async (req, res) => {
  try {
    const { email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await db.query(
      `INSERT INTO admins (email, password)
       VALUES ($1, $2)
       RETURNING *`,
      [email, hashedPassword]
    );

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// LOGIN
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await db.query(
      "SELECT * FROM admins WHERE email=$1",
      [email]
    );

    const admin = result.rows[0];

    if (!admin) {
      return res.status(401).json({
        error: "Invalid credentials",
      });
    }

    const validPassword = await bcrypt.compare(
      password,
      admin.password
    );

    if (!validPassword) {
      return res.status(401).json({
        error: "Invalid credentials",
      });
    }

    const token = jwt.sign(
      {
        id: admin.id,
        email: admin.email,
      },
      "supersecretkey",
      { expiresIn: "7d" }
    );

    res.json({
      token,
      admin: {
        email: admin.email,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
/* =========================
   M-PESA STK PUSH
========================= */

app.post("/stkpush", async (req, res) => {
  try {
    const { phone, amount } = req.body;

    // GET ACCESS TOKEN
    const auth = Buffer.from(
      `${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`
    ).toString("base64");

    const tokenResponse = await axios.get(
      "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials",
      {
        headers: {
          Authorization: `Basic ${auth}`,
        },
      }
    );

    const accessToken = tokenResponse.data.access_token;

    // TIMESTAMP
    const timestamp = new Date()
      .toISOString()
      .replace(/[-:TZ.]/g, "")
      .slice(0, 14);

    // PASSWORD
    const password = Buffer.from(
      `${process.env.MPESA_SHORTCODE}${process.env.MPESA_PASSKEY}${timestamp}`
    ).toString("base64");

    // STK PUSH
    const stkResponse = await axios.post(
      "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest",
      {
        BusinessShortCode: process.env.MPESA_SHORTCODE,
        Password: password,
        Timestamp: timestamp,
        TransactionType: "CustomerPayBillOnline",
        Amount: amount,
        PartyA: phone,
        PartyB: process.env.MPESA_SHORTCODE,
        PhoneNumber: phone,
        CallBackURL: "https://example.com/callback",
        AccountReference: "Muringi Style",
        TransactionDesc: "Fashion Payment",
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    res.json(stkResponse.data);

  } catch (error) {
    console.log(error.response?.data || error.message);

    res.status(500).json({
      error: error.response?.data || error.message,
    });
  }
});
/* =========================
   START SERVER
========================= */

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});