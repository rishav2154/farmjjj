import "dotenv/config";
import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const app = express();
const PORT = process.env.PORT || 3001;

// ── Middleware ──
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

// ── MySQL pool ──
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "real_farms",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  timezone: "+00:00",
});

// ── JWT helpers ──
const JWT_SECRET = process.env.JWT_SECRET || "trf_jwt_secret";
const JWT_EXPIRES = process.env.JWT_EXPIRES_IN || "24h";

function signToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES });
}

function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Missing authorization token" });
  }
  try {
    req.admin = jwt.verify(header.slice(7), JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

// ── Audit helper ──
async function auditLog(adminId, action, entityType, entityId, details, ip) {
  await pool.execute(
    `INSERT INTO audit_logs (admin_id, action, entity_type, entity_id, details, ip_address) VALUES (?, ?, ?, ?, ?, ?)`,
    [adminId || null, action, entityType, entityId || null, details ? JSON.stringify(details) : null, ip || null],
  );
}

// ══════════════════════════════════════════
//  API ROUTES
// ══════════════════════════════════════════

// ── POST /api/admin/login ──
app.post("/api/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Email and password required" });

    const [rows] = await pool.execute("SELECT * FROM admins WHERE email = ?", [email]);
    const admin = rows[0];
    if (!admin) return res.status(401).json({ error: "Invalid credentials" });

    const match = await bcrypt.compare(password, admin.password_hash);
    if (!match) return res.status(401).json({ error: "Invalid credentials" });

    const token = signToken({ id: admin.id, email: admin.email, role: admin.role, name: admin.name });

    await auditLog(admin.id, "LOGIN", "admin", admin.id, { email }, req.ip);

    res.json({
      token,
      admin: { id: admin.id, email: admin.email, name: admin.name, role: admin.role },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ── GET /api/dashboard ──
app.get("/api/dashboard", authMiddleware, async (req, res) => {
  try {
    const [shipCount] = await pool.execute("SELECT COUNT(*) as total FROM shipments");
    const [statusCounts] = await pool.execute(
      "SELECT status, COUNT(*) as count FROM shipments GROUP BY status",
    );
    const [recent] = await pool.execute(
      "SELECT id, container_number, buyer_name, product_name, status, created_at FROM shipments ORDER BY created_at DESC LIMIT 5",
    );
    const [auditCount] = await pool.execute("SELECT COUNT(*) as total FROM audit_logs");

    res.json({
      totalShipments: shipCount[0].total,
      totalAuditLogs: auditCount[0].total,
      statusCounts: Object.fromEntries(statusCounts.map((r) => [r.status, r.count])),
      recentShipments: recent,
    });
  } catch (err) {
    console.error("Dashboard error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ── POST /api/shipments ──
app.post("/api/shipments", authMiddleware, async (req, res) => {
  try {
    const {
      container_number,
      buyer_name,
      buyer_email,
      buyer_country,
      product_name,
      product_category,
      quantity,
      destination_port,
      origin_port,
      estimated_arrival,
      notes,
    } = req.body;

    if (!container_number || !buyer_name || !product_name || !product_category || !quantity) {
      return res.status(400).json({ error: "Required fields missing" });
    }

    const [result] = await pool.execute(
      `INSERT INTO shipments
        (container_number, buyer_name, buyer_email, buyer_country, product_name, product_category,
         quantity, destination_port, origin_port, estimated_arrival, notes, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        container_number, buyer_name, buyer_email || null, buyer_country || null,
        product_name, product_category, quantity, destination_port || null,
        origin_port || "Mundra Port, India", estimated_arrival || null, notes || null, req.admin.id,
      ],
    );

    const shipmentId = result.insertId;

    // Create initial tracking update
    await pool.execute(
      `INSERT INTO tracking_updates (shipment_id, status, notes, updated_by) VALUES (?, 'Order Confirmed', 'Shipment created', ?)`,
      [shipmentId, req.admin.id],
    );

    await auditLog(req.admin.id, "CREATE_SHIPMENT", "shipment", shipmentId, { container_number, buyer_name, product_name }, req.ip);

    res.status(201).json({ id: shipmentId, container_number, message: "Shipment created" });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") return res.status(409).json({ error: "Container number already exists" });
    console.error("Create shipment error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ── GET /api/shipments ──
app.get("/api/shipments", authMiddleware, async (req, res) => {
  try {
    const { status, search, page = 1, limit = 20 } = req.query;
    const offset = (Number(page) - 1) * Number(limit);

    let where = [];
    let params = [];

    if (status && status !== "all") {
      where.push("status = ?");
      params.push(status);
    }
    if (search) {
      where.push("(container_number LIKE ? OR buyer_name LIKE ? OR product_name LIKE ?)");
      const term = `%${search}%`;
      params.push(term, term, term);
    }

    const whereClause = where.length ? `WHERE ${where.join(" AND ")}` : "";

    const [rows] = await pool.execute(
      `SELECT * FROM shipments ${whereClause} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
      [...params, Number(limit), offset],
    );

    const [countResult] = await pool.execute(`SELECT COUNT(*) as total FROM shipments ${whereClause}`, params);

    res.json({ shipments: rows, total: countResult[0].total, page: Number(page), limit: Number(limit) });
  } catch (err) {
    console.error("List shipments error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ── GET /api/shipments/:id ──
app.get("/api/shipments/:id", authMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM shipments WHERE id = ?", [req.params.id]);
    if (!rows[0]) return res.status(404).json({ error: "Shipment not found" });

    const [updates] = await pool.execute(
      "SELECT * FROM tracking_updates WHERE shipment_id = ? ORDER BY created_at ASC",
      [req.params.id],
    );

    res.json({ ...rows[0], trackingUpdates: updates });
  } catch (err) {
    console.error("Get shipment error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ── PUT /api/shipments/:id ──
app.put("/api/shipments/:id", authMiddleware, async (req, res) => {
  try {
    const fields = [];
    const values = [];

    const allowed = [
      "buyer_name", "buyer_email", "buyer_country", "product_name", "product_category",
      "quantity", "destination_port", "origin_port", "estimated_arrival", "notes",
    ];

    for (const key of allowed) {
      if (req.body[key] !== undefined) {
        fields.push(`${key} = ?`);
        values.push(req.body[key]);
      }
    }

    if (!fields.length) return res.status(400).json({ error: "No valid fields to update" });

    values.push(req.params.id);
    await pool.execute(`UPDATE shipments SET ${fields.join(", ")} WHERE id = ?`, values);

    await auditLog(req.admin.id, "UPDATE_SHIPMENT", "shipment", Number(req.params.id), { fields: fields.map((f) => f.split("=")[0].trim()) }, req.ip);

    res.json({ message: "Shipment updated" });
  } catch (err) {
    console.error("Update shipment error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ── DELETE /api/shipments/:id ──
app.delete("/api/shipments/:id", authMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT container_number FROM shipments WHERE id = ?", [req.params.id]);
    if (!rows[0]) return res.status(404).json({ error: "Shipment not found" });

    await pool.execute("DELETE FROM shipments WHERE id = ?", [req.params.id]);

    await auditLog(req.admin.id, "DELETE_SHIPMENT", "shipment", Number(req.params.id), { container_number: rows[0].container_number }, req.ip);

    res.json({ message: "Shipment deleted" });
  } catch (err) {
    console.error("Delete shipment error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ── POST /api/tracking/update ──
app.post("/api/tracking/update", authMiddleware, async (req, res) => {
  try {
    const { shipment_id, status, location, notes } = req.body;
    if (!shipment_id || !status) return res.status(400).json({ error: "shipment_id and status required" });

    const validStatuses = [
      "Order Confirmed", "Processing", "Packed", "Container Loaded",
      "Port Departure", "In Transit", "Customs Clearance", "Delivered",
    ];
    if (!validStatuses.includes(status)) return res.status(400).json({ error: "Invalid status value" });

    const [rows] = await pool.execute("SELECT container_number FROM shipments WHERE id = ?", [shipment_id]);
    if (!rows[0]) return res.status(404).json({ error: "Shipment not found" });

    // Create tracking update
    await pool.execute(
      `INSERT INTO tracking_updates (shipment_id, status, location, notes, updated_by) VALUES (?, ?, ?, ?, ?)`,
      [shipment_id, status, location || null, notes || null, req.admin.id],
    );

    // Update shipment status
    await pool.execute("UPDATE shipments SET status = ? WHERE id = ?", [status, shipment_id]);

    // Create audit log
    await auditLog(
      req.admin.id, "TRACKING_UPDATE", "tracking", shipment_id,
      { container_number: rows[0].container_number, status, location, notes }, req.ip,
    );

    res.json({ message: "Tracking updated" });
  } catch (err) {
    console.error("Tracking update error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ── GET /api/tracking/:containerNumber ── (PUBLIC — no auth)
app.get("/api/tracking/:containerNumber", async (req, res) => {
  try {
    const { containerNumber } = req.params;

    const [rows] = await pool.execute(
      `SELECT id, container_number, buyer_name, buyer_country, product_name, product_category,
              quantity, destination_port, origin_port, status, estimated_arrival, created_at
       FROM shipments WHERE container_number = ?`,
      [containerNumber],
    );

    if (!rows[0]) return res.status(404).json({ error: "Shipment not found" });

    const [updates] = await pool.execute(
      `SELECT status, location, notes, created_at FROM tracking_updates WHERE shipment_id = ? ORDER BY created_at ASC`,
      [rows[0].id],
    );

    res.json({ shipment: rows[0], updates });
  } catch (err) {
    console.error("Public tracking error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ── GET /api/audit-logs ──
app.get("/api/audit-logs", authMiddleware, async (req, res) => {
  try {
    const { page = 1, limit = 25, action, entity_type } = req.query;
    const offset = (Number(page) - 1) * Number(limit);

    let where = [];
    let params = [];

    if (action) {
      where.push("a.action = ?");
      params.push(action);
    }
    if (entity_type) {
      where.push("a.entity_type = ?");
      params.push(entity_type);
    }

    const whereClause = where.length ? `WHERE ${where.join(" AND ")}` : "";

    const [rows] = await pool.execute(
      `SELECT a.*, adm.name as admin_name, adm.email as admin_email
       FROM audit_logs a
       LEFT JOIN admins adm ON a.admin_id = adm.id
       ${whereClause}
       ORDER BY a.created_at DESC
       LIMIT ? OFFSET ?`,
      [...params, Number(limit), offset],
    );

    const [countResult] = await pool.execute(
      `SELECT COUNT(*) as total FROM audit_logs a ${whereClause}`,
      params,
    );

    res.json({ logs: rows, total: countResult[0].total, page: Number(page), limit: Number(limit) });
  } catch (err) {
    console.error("Audit logs error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ── Health check ──
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// ── Start ──
app.listen(PORT, () => {
  console.log(`The Real Farms API running on port ${PORT}`);
});
