import mongoose from "mongoose";

const CallRequestSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
    },

    service: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.CallRequest ||
  mongoose.model("CallRequest", CallRequestSchema);