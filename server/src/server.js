import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import bcrypt from "bcryptjs";
import path from "path";
import { fileURLToPath } from "url";
import { connectDB } from "./config/db.js";
import User from "./models/User.js";
import authRoutes from "./routes/auth.js";
import complaintRoutes from "./routes/complaints.js";
import chatRoutes from "./routes/chat.js";
const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
// 1. Allowed frontend URLs
const allowedOrigins = [
  "https://namma-area-fix-mern-project.vercel.app",
  "http://localhost:5173",
  "http://10.202.223.4:5173",
  ...(process.env.CLIENT_URL || "")
    .split(",")
    .map((url) => url.trim())
    .filter(Boolean),
];

// 2. CORS configuration
const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`CORS blocked origin: ${origin}`));
    }
  },

  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

// 3. Enable CORS
app.use(cors(corsOptions));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));
app.use("/uploads", express.static(path.resolve(__dirname, "../uploads")));
app.use(
  "/api",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
  }),
);
app.get("/api/health", (req, res) =>
  res.json({ status: "ok", service: "Namma Area Fix API" }),
);
app.use("/api/auth", authRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/chat", chatRoutes);
app.use((err, req, res, next) => {
  console.error(err);
  if (err.code === "LIMIT_FILE_SIZE")
    return res.status(400).json({ message: "Image must be 5 MB or smaller." });
  res.status(500).json({ message: err.message || "Unexpected server error." });
});
const port = process.env.PORT || 5000;
connectDB()
  .then(async () => {
    if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
      const exists = await User.findOne({
        email: process.env.ADMIN_EMAIL.toLowerCase(),
      });
      if (!exists) {
        await User.create({
          name: process.env.ADMIN_NAME || "Administrator",
          email: process.env.ADMIN_EMAIL,
          password: await bcrypt.hash(process.env.ADMIN_PASSWORD, 12),
          role: "admin",
        });
        console.log(
          "Bootstrap admin account created. Change its password after first login.",
        );
      }
    }
    app.listen(port, () => {
      console.log(`API running at http://localhost:${port}`);
    });
  })
  .catch((e) => {
    console.error("MongoDB Startup Error:");
    console.error("Name:", e.name);
    console.error("Message:", e.message);

    if (e.reason?.servers) {
      for (const [address, server] of e.reason.servers) {
        console.error("\nServer:", address);
        console.error("Error:", server.error?.name);
        console.error("Details:", server.error?.message);
      }
    }

    process.exit(1);
  });
