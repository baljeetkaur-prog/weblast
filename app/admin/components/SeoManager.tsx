"use client";

import { useEffect, useState } from "react";
import "./ContactQueries.css";
import toast from "react-hot-toast";

type SeoType = {
  page: string;
  title: string;
  description: string;
  keywords: string;
};

const pagesList = [
  { value: "home", label: "Home" },
  { value: "about", label: "About" },
  { value: "services", label: "Services" },

  // Service Details
  { value: "industrial-equipment-cleaning", label: "Industrial Equipment Cleaning" },
  { value: "fire-and-smoke-damage-restoration", label: "Fire & Smoke Damage Restoration" },
  { value: "automotive-and-transport-cleaning", label: "Automotive & Transport Cleaning" },
  { value: "construction-and-surface-preparation", label: "Construction & Surface Preparation" },
  { value: "electrical-and-sensitive-equipment-cleaning", label: "Electrical & Sensitive Equipment Cleaning" },
  { value: "food-and-beverage-industry-cleaning", label: "Food & Beverage Industry Cleaning" },
  { value: "marine-and-ship-cleaning", label: "Marine & Ship Cleaning" },
  { value: "printing-and-manufacturing-equipment-cleaning", label: "Printing & Manufacturing Equipment Cleaning" },
  { value: "water-damage-and-structural-drying", label: "Water Damage & Structural Drying" },

  // Other Pages
  { value: "blogs", label: "Blogs" },
  { value: "faq", label: "FAQ" },
  { value: "contact", label: "Contact Us" },
  { value: "gallery", label: "Gallery" },  
  { value: "get-quote", label: "Get a Quote" },
];

export default function SeoManager() {
  const [selectedPage, setSelectedPage] = useState("home");
  const [form, setForm] = useState<SeoType>({
    page: "home",
    title: "",
    description: "",
    keywords: "",
  });

const fetchSeo = async (page: string) => {
  try {
    const res = await fetch(`/api/seo?page=${page}`);
    const result = await res.json();

    if (result.success) {
      setForm(result.data);
    }
  } catch (error) {
    console.error(error);
  }
};
  useEffect(() => {
    fetchSeo(selectedPage);
  }, [selectedPage]);

 const handleSubmit = async (e: any) => {
  e.preventDefault();

  try {
    const res = await fetch("/api/seo", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const result = await res.json();

    if (result.success) {
      toast.success("SEO Updated Successfully");
    } else {
      toast.error(result.message || "Failed to update SEO");
    }
  } catch (error) {
    console.error(error);
    toast.error("Something went wrong");
  }
};

  return (
    <div className="admindash-table-wrapper">

    <form onSubmit={handleSubmit}>

  <div className="admindash-form-group">
    <label>Select Page</label>
<select
  value={selectedPage}
  onChange={(e) => {
    setSelectedPage(e.target.value);

    // 👇 VERY IMPORTANT
    setForm((prev) => ({
      ...prev,
      page: e.target.value,
    }));
  }}
>
  {pagesList.map((p) => (
    <option key={p.value} value={p.value}>
      {p.label}
    </option>
  ))}
</select>
  </div>

  <div className="admindash-form-group">
    <label>Meta Title</label>
    <input
      type="text"
      value={form.title}
      onChange={(e) =>
        setForm({ ...form, title: e.target.value })
      }
    />
  </div>

  <div className="admindash-form-group">
    <label>Description</label>
    <textarea
      value={form.description}
      onChange={(e) =>
        setForm({ ...form, description: e.target.value })
      }
    />
  </div>

  <div className="admindash-form-group">
    <label>Keywords</label>
    <input
      type="text"
      value={form.keywords}
      onChange={(e) =>
        setForm({ ...form, keywords: e.target.value })
      }
    />
  </div>

  <button className="admindash-btn" type="submit">
    Save SEO
  </button>

</form>
    </div>
  );
}