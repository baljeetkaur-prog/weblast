"use client";

import "./GetQuote.css";
import { FaPaperPlane } from "react-icons/fa";
import { useState, useEffect } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import AOS from "aos";
import "aos/dist/aos.css";
import toast from "react-hot-toast";
import { useT } from "@/lib/useT";

export default function GetQuote() {
  const t = useT().getQuotePage;
  const [files, setFiles] = useState<File[]>([]);
  const [fileInputKey, setFileInputKey] = useState(Date.now());
const uploadFiles = async (): Promise<string[]> => {
  if (files.length === 0) return [];

  const formData = new FormData();

  files.forEach((file) => {
    formData.append("files", file);
  });

  const res = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });

  const data = await res.json();

  if (!data.success) throw new Error("Upload failed");

  return data.urls;
};

  // ✅ STATIC OPTIONS (NOT IN TRANSLATIONS)
  const serviceOptions = [
      "Marine & Ship Cleaning",
        "Fire & Smoke Damage Restoration",
            "Water Damage & Structural Drying",
             "Construction & Surface Preparation",
    "Industrial Equipment Cleaning",
  
    "Automotive & Transport Cleaning",
   
    "Electrical & Sensitive Equipment Cleaning",
    "Food & Beverage Industry Cleaning",
  
    "Printing & Manufacturing Equipment Cleaning",

  ];

  const requirementOptions = [
    "General Inquiry",
    "Site Inspection",
    "Urgent Service",
    "Maintenance Contract",
  ];

  const [captchaValue, setCaptchaValue] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    email: "",
    phone: "",
    service: "",
    requirementType: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleCaptcha = (value: string | null) => {
    setCaptchaValue(value);
  };

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
const handleSubmit = async (e: any) => {
  e.preventDefault();

  if (!captchaValue) {
    toast.error(t.errors.captcha);
    return;
  }

  const { name, email, phone, service } = formData;

  if (!name || !email || !phone || !service) {
    toast.error(t.errors.required);
    return;
  }

  setLoading(true);

  try {
    // 1️⃣ Upload files to Cloudinary
    const uploadedUrls = await uploadFiles();

    const payload = {
      ...formData,
      attachments: uploadedUrls,
    };

    // 2️⃣ Backend request
    const backendRequest = fetch("/api/quote", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

const formspreeRequest = fetch("https://formspree.io/f/mbdqepre", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  body: JSON.stringify({
    ...formData,

    attachments: uploadedUrls.length
      ? "Attachments:\n" +
        uploadedUrls
          .map((url, i) => `File ${i + 1}: ${url}`)
          .join("\n")
      : "Attachments: None",
  }),
});

    const [backendRes, formspreeRes] = await Promise.all([
      backendRequest,
      formspreeRequest,
    ]);

    const backendData = await backendRes.json();

    if (backendData?.success || formspreeRes.ok) {
      toast.success(t.success);

      setFormData({
        name: "",
        address: "",
        email: "",
        phone: "",
        service: "",
        requirementType: "",
        message: "",
      });

      setFiles([]);
setFileInputKey(Date.now());
      setCaptchaValue(null);
    } else {
      toast.error(t.errors.generic);
    }
  } catch (err) {
    console.error(err);
    toast.error(t.errors.submit);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);
  useEffect(() => {
  const urls = files.map((file) => URL.createObjectURL(file));

  return () => {
    urls.forEach((url) => URL.revokeObjectURL(url));
  };
}, [files]);

  return (
    <>
      {/* ===== Banner ===== */}
      <section className="getquote-banner">
        <div className="getquote-overlay"></div>

        <div className="getquote-banner-container">
          <h1 className="getquote-title" data-aos="fade-up">
            {t.banner.title}
          </h1>

          <div className="getquote-breadcrumb" data-aos="fade-up" data-aos-delay="150">
            <a href="/">{t.banner.breadcrumbHome}</a>
            <span> / </span>
            <span>{t.banner.title}</span>
          </div>
        </div>
      </section>

      <section className="getquote-section">
        <div className="getquote-container">

          {/* LEFT CONTENT */}
          <div className="getquote-left">
            <span className="getquote-subtitle" data-aos="fade-right">
              {t.left.subtitle}
            </span>

            <h2 data-aos="fade-right" data-aos-delay="100">
              {t.left.title}
            </h2>

            <p data-aos="fade-right" data-aos-delay="200">
              {t.left.p1}
            </p>

            <p data-aos="fade-right" data-aos-delay="300">
              {t.left.p2}
            </p>
          </div>

          {/* RIGHT FORM */}
          <div className="getquote-form" data-aos="fade-left" data-aos-delay="150">
            <form onSubmit={handleSubmit}>

              <div className="getquote-row">
                <div className="getquote-group">
                  <label>
                    {t.form.name}<span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder={t.placeholders.name}
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="getquote-group">
                  <label>{t.form.address}</label>
                  <input
                    type="text"
                    name="address"
                    placeholder={t.placeholders.address}
                    value={formData.address}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="getquote-row">
                <div className="getquote-group">
                  <label>
                    {t.form.email}<span className="required">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder={t.placeholders.email}
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="getquote-group">
                  <label>
                    {t.form.phone}<span className="required">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder={t.placeholders.phone}
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="getquote-row">
                <div className="getquote-group">
                  <label>
                    {t.form.service}<span className="required">*</span>
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">{t.placeholders.selectService}</option>
                    {serviceOptions.map((s, i) => (
                      <option key={i} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="getquote-group">
                  <label>{t.form.requirementType}</label>
                <select
  name="requirementType"
  value={formData.requirementType}
  onChange={handleChange}
  required   
>
                    <option value="">
                      {t.placeholders.selectRequirement}
                    </option>
                    {requirementOptions.map((r, i) => (
                      <option key={i} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="getquote-group">
  <label>Attach Files (Images/Reports)</label>
<input
  key={fileInputKey}
  type="file"
  multiple
  accept="image/*,.pdf"
  onChange={(e) => {
    if (!e.target.files) return;
    setFiles(Array.from(e.target.files));
  }}
/>
</div>
<div className="file-preview">
  {files.length > 0 &&
    files.map((file, index) => (
      <div key={index} className="file-preview-item">
        {file.type.startsWith("image/") ? (
          <img src={URL.createObjectURL(file)} alt="preview" />
        ) : (
          <p>{file.name}</p>
        )}
      </div>
    ))}
</div>

              <div className="getquote-group">
                <label>{t.form.message}</label>
                <textarea
                  name="message"
                  placeholder={t.placeholders.message}
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <div className="getquote-captcha">
                <ReCAPTCHA
                  sitekey="6LcjhLAsAAAAAFBP38F7S2p_WAq0NzlkyDfKwLhv"
                  onChange={handleCaptcha}
                />
              </div>

              <button
                type="submit"
                className="getquote-btn"
                disabled={!captchaValue || loading}
              >
                {loading ? t.buttons.loading : t.buttons.submit}{" "}
                <FaPaperPlane className="getquote-icon" />
              </button>

            </form>
          </div>

        </div>
      </section>
    </>
  );
}