import mongoose from "mongoose";
const complaintSchema = new mongoose.Schema(
  {
    complaintId: { type: String, unique: true, index: true },
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: [
        "Road Damage",
        "Garbage",
        "Water Leakage",
        "Street Light",
        "Drainage",
        "Other",
      ],
      required: true,
    },
    description: { type: String, required: true },
    locationName: { type: String, required: true },
    coordinates: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
    },
    photoUrl: String,
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved"],
      default: "Pending",
    },
    updates: [
      {
        status: String,
        note: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true },
);
complaintSchema.pre("validate", function (next) {
  if (!this.complaintId)
    this.complaintId = `NAF-${Date.now().toString().slice(-7)}-${Math.floor(100 + Math.random() * 900)}`;
  next();
});
export default mongoose.model("Complaint", complaintSchema);
