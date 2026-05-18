"use client";

import React, { useEffect, useState } from "react";
import "./ContactPage.css";
import {
  FaPhone,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaPaperPlane,
} from "react-icons/fa";
import ReCAPTCHA from "react-google-recaptcha";
import AOS from "aos";
import "aos/dist/aos.css";
import toast from "react-hot-toast";
import { useT } from "@/lib/useT";

const ContactPage = () => {
  const t = useT().contactPage;

  const [captchaValue, setCaptchaValue] = useState<string | null>(null);

  const [files, setFiles] = useState<File[]>([]);
  const [fileInputKey, setFileInputKey] = useState(Date.now());

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  // =========================
  // 🔥 UPLOAD FILES
  // =========================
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

  const handleCaptcha = (value: string | null) => {
    setCaptchaValue(value);
  };

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // 🚀 SUBMIT
  // =========================
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!captchaValue) {
      toast.error("Please verify captcha");
      return;
    }

    setLoading(true);

    try {
      // 1️⃣ Upload files
      const uploadedUrls = await uploadFiles();

      const payload = {
        ...formData,
        attachments: uploadedUrls,
      };

      // 2️⃣ Backend
      const backendRequest = fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      // 3️⃣ Formspree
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
        toast.success("Message sent successfully!");

        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });

        setFiles([]);
        setFileInputKey(Date.now());
        setCaptchaValue(null);
      } else {
        toast.error("Something went wrong");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error sending message");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // 🎬 AOS
  // =========================
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  // 🧹 CLEANUP PREVIEW URLS
  useEffect(() => {
    const urls = files.map((file) => URL.createObjectURL(file));

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [files]);

  return (
    <div className="contactpage">
      {/* ===== Banner ===== */}
      <div className="contactpage-banner">
        <div className="contactpage-overlay" />

        <div className="contactpage-container">
          <h1 className="contactpage-title" data-aos="fade-up">
            {t.banner.title}
          </h1>

          <div
            className="contactpage-breadcrumb"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            <a href="/">{t.banner.breadcrumbHome}</a>
            <span> / </span>
            <span>{t.banner.title}</span>
          </div>
        </div>
      </div>

      {/* ===== Contact Section ===== */}
      <div className="contactpage-section">
        <div className="contactpage-inner">
          {/* LEFT FORM */}
          <div className="contactpage-left">
            <h2 data-aos="fade-right">{t.section.heading}</h2>

            <p data-aos="fade-right" data-aos-delay="150">
              {t.section.description}
            </p>

            <form className="contactpage-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>
                    {t.labels.name}
                    <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>
                    {t.labels.email}
                    <span className="required">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>
                    {t.labels.phone}
                    <span className="required">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>{t.labels.subject}</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* 🔥 FILE UPLOAD */}
              <div className="form-group full-width">
                <label>Attach Files</label>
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

              {/* 🔥 PREVIEW */}
             <div className="contact-file-preview">
  {files.map((file, i) => (
    <div key={i} className="contact-file-preview-item">
                    {file.type.startsWith("image/") ? (
                      <img src={URL.createObjectURL(file)} alt="preview" />
                    ) : (
                      <p>{file.name}</p>
                    )}
                  </div>
                ))}
              </div>

              <div className="form-group full-width">
                <label>
                  {t.labels.message}
                  <span className="required">*</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <ReCAPTCHA
                sitekey="6LcjhLAsAAAAAFBP38F7S2p_WAq0NzlkyDfKwLhv"
                onChange={handleCaptcha}
              />

              <button type="submit" disabled={!captchaValue || loading}>
                {loading ? t.section.sending : t.section.button}{" "}
                <FaPaperPlane />
              </button>
            </form>
          </div>

          {/* RIGHT SIDE (unchanged) */}
          <div className="contactpage-right">
            <h2 data-aos="fade-left">{t.location.title}</h2>

            <div className="contactpage-map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18..."
                width="100%"
                height="250"
                loading="lazy"
              />
            </div>

            <div className="contactpage-info">
              <h2>{t.location.contactDetails}</h2>
              <p>
                <FaPhone /> +64 2040660069
              </p>
              <p>
                <FaEnvelope /> info@weblast.co.nz
              </p>
            </div>

            <div className="contactpage-social">
                <FaInstagram /> 
              <FaFacebookF />
             
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;