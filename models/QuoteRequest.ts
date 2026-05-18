import mongoose from "mongoose";

const QuoteRequestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    address: { type: String, default: "" },
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true },
    service: { type: String, required: true },
    requirementType: { type: String, default: "" },
    message: { type: String, default: "" },

    // ✅ NEW FIELD
    attachments: {
      type: [String], 
      default: [],
    },
  },
  { timestamps: true }
);

export default mongoose.models.QuoteRequest ||
  mongoose.model("QuoteRequest", QuoteRequestSchema);