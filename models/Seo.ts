import mongoose from "mongoose";

const SeoSchema = new mongoose.Schema(
  {
    page: {
      type: String,
      required: true,
      unique: true, // one SEO per page
    },
    title: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      default: "",
    },
    keywords: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

export default mongoose.models.Seo || mongoose.model("Seo", SeoSchema);