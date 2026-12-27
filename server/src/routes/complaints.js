import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import Complaint from "../models/Complaint.js";
import { protect, adminOnly } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";
const router = Router();
const dir = path.resolve("uploads");
fs.mkdirSync(dir, { recursive: true });
const storage = multer.diskStorage({
  destination: dir,
  filename: (req, file, cb) =>
    cb(
      null,
      `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname).toLowerCase()}`,
    ),
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) =>
    cb(null, /^image\/(jpeg|png|webp)$/.test(file.mimetype)),
});
router.post(
  "/",
  protect,
  upload.single("photo"),
  asyncHandler(async (req, res) => {
    const { title, category, description, locationName, lat, lng } = req.body;
    if (
      !title ||
      !category ||
      !description ||
      !locationName ||
      !Number.isFinite(+lat) ||
      !Number.isFinite(+lng)
    )
      return res
        .status(400)
        .json({
          message:
            "Please complete all required fields and choose a map location.",
        });
    const item = await Complaint.create({
      title,
      category,
      description,
      locationName,
      coordinates: { lat: +lat, lng: +lng },
      photoUrl: req.file ? `/uploads/${req.file.filename}` : undefined,
      user: req.user.id,
      updates: [
        {
          status: "Pending",
          note: "Complaint received and waiting for review.",
        },
      ],
    });
    res.status(201).json(item);
  }),
);
router.get(
  "/mine",
  protect,
  asyncHandler(async (req, res) =>
    res.json(
      await Complaint.find({ user: req.user.id }).sort({ createdAt: -1 }),
    ),
  ),
);
router.get(
  "/track/:id",
  asyncHandler(async (req, res) => {
    const item = await Complaint.findOne({
      complaintId: req.params.id.toUpperCase(),
    }).select("-user");
    if (!item)
      return res
        .status(404)
        .json({ message: "No complaint was found with that ID." });
    res.json(item);
  }),
);
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.category) filter.category = req.query.category;
    res.json(
      await Complaint.find(filter)
        .select("-user")
        .sort({ createdAt: -1 })
        .limit(300),
    );
  }),
);
router.patch(
  "/:id/status",
  protect,
  adminOnly,
  asyncHandler(async (req, res) => {
    const { status, note = "Status updated by the city team." } = req.body;
    if (!["Pending", "In Progress", "Resolved"].includes(status))
      return res.status(400).json({ message: "Invalid complaint status." });
    const item = await Complaint.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Complaint not found." });
    item.status = status;
    item.updates.push({ status, note });
    await item.save();
    res.json(item);
  }),
);
router.get(
  "/stats/summary",
  protect,
  adminOnly,
  asyncHandler(async (req, res) => {
    const [total, pending, inProgress, resolved, recent] = await Promise.all([
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: "Pending" }),
      Complaint.countDocuments({ status: "In Progress" }),
      Complaint.countDocuments({ status: "Resolved" }),
      Complaint.find().select("-user").sort({ createdAt: -1 }).limit(8),
    ]);
    res.json({ total, pending, inProgress, resolved, recent });
  }),
);
export default router;
