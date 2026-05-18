"use client";

import { FaChevronRight, FaPhoneAlt } from "react-icons/fa";
import "./FireDamage.css";
import Link from "next/link";
import { FaCheck } from "react-icons/fa";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import toast from "react-hot-toast";
import { useServiceT } from "@/lib/useServiceT";

const ReactCompareSlider = dynamic(
  () => import("react-compare-slider").then((mod) => mod.ReactCompareSlider),
  { ssr: false }
);

const ReactCompareSliderImage = dynamic(
  () =>
    import("react-compare-slider").then(
      (mod) => mod.ReactCompareSliderImage
    ),
  { ssr: false }
);

const ReactCompareSliderHandle = dynamic(
  () =>
    import("react-compare-slider").then(
      (mod) => mod.ReactCompareSliderHandle
    ),
  { ssr: false }
);

export default function FireDamagePage() {
  const t = useServiceT("fire");

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: t.banner.title,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

const handleSubmit = async (e: any) => {
  e.preventDefault();

  if (!formData.name || !formData.phone) {
    toast.error(t.callback.error);
    return;
  }

  setLoading(true);

  try {
    const payload = formData;

    // 1️⃣ Backend API (your system)
    const backendRequest = fetch("/api/callback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    // 2️⃣ Formspree (email system)
    const formspreeRequest = fetch("https://formspree.io/f/mbdqepre", {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
      body: new FormData(e.target),
    });

    const [backendRes, formspreeRes] = await Promise.all([
      backendRequest,
      formspreeRequest,
    ]);

    const backendData = await backendRes.json();

    if (backendData?.success || formspreeRes.ok) {
      toast.success(t.callback.success);

      setFormData({
        name: "",
        phone: "",
        service: t.banner.title,
      });
    } else {
      toast.error("Something went wrong");
    }
  } catch (err) {
    console.error(err);
    toast.error("Error submitting request");
  } finally {
    setLoading(false);
  }
};
  const SERVICE_OPTIONS = [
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

  return (
    <div className="firedamage">
      {/* ===== Banner ===== */}
      <div className="firedamage-banner">
        <div className="firedamage-overlay" />

        <div className="firedamage-container">
          <h1 className="firedamage-title" data-aos="fade-up">
            {t.banner.title}
          </h1>

          <div
            className="firedamage-breadcrumb"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            <Link href="/">{t.banner.breadcrumbHome}</Link>
            <span> / </span>
            <Link href="/services">{t.banner.breadcrumbServices}</Link>
            <span> / {t.banner.title}</span>
          </div>
        </div>
      </div>

      {/* ===== Section ===== */}
      <section className="firedamage-section">
        <div className="firedamage-inner">

          {/* LEFT */}
          <div className="firedamage-left">
            <div className="firedamage-box">
              <h3>{t.sidebar.title}</h3>

              <ul>
                {t.sidebar.services.map((service: any, i: number) => (
                  <li key={i}>
                    <Link href={service.link}>
                      <FaChevronRight className="marine-list-icon" />
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="firedamage-box contact-box">
              <img src="/images/contact_girl.jpg" alt="contact" />

              <h4>{t.contactBox.title}</h4>
              <p>{t.contactBox.text}</p>

              <Link href="/contact" className="firedamage-contact-btn">
                <FaPhoneAlt className="firedamage-btn-icon" />
                {t.contactBox.button}
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          <div className="firedamage-right">
            <h2 data-aos="fade-up">{t.content.title}</h2>

            {t.content.paragraphs.map((para: string, i: number) => (
              <p key={i} data-aos="fade-up" data-aos-delay={100 * (i + 1)}>
                {para}
              </p>
            ))}

            {/* Images */}
            <div
              className="firedamage-images"
              data-aos="zoom-in"
              data-aos-delay="150"
            >
              <img src="/images/fire1_new.jpeg" alt="" />
              <img src="/images/fire2_new.jpeg" alt="" />
            </div>

            <div className="firedamage-divider"></div>

            {/* CALLBACK */}
            <div className="firedamage-callback">
              <h3 className="firedamage-callback-title">
                {t.callback.title}
              </h3>

              <div className="firedamage-callback-box">
                <form
                  className="firedamage-callback-form"
                  onSubmit={handleSubmit}
                >
                  <div className="firedamage-callback-row">
                    <input
                      type="text"
                      name="name"
                      placeholder={t.callback.name}
                      value={formData.name}
                      onChange={handleChange}
                    />

                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                    >
                   {SERVICE_OPTIONS.map((service, i) => (
<option key={i} value={service}>
  {service}
</option>
))}
                    </select>
                  </div>

                  <div className="firedamage-callback-row">
                    <input
                      type="tel"
                      name="phone"
                      placeholder={t.callback.phone}
                      value={formData.phone}
                      onChange={handleChange}
                    />

                    <button
                      type="submit"
                      className="firedamage-callback-btn"
                      disabled={loading}
                    >
                      <FaPhoneAlt className="firedamage-callback-icon" />
                      {loading
                        ? t.callback.loading
                        : t.callback.button}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* FEATURE */}
            <div className="firedamage-feature">
              <div
                className="firedamage-feature-left"
                data-aos="fade-right"
              >
                <h3 className="firedamage-feature-title">
                  {t.feature.title}
                </h3>

                <p className="firedamage-feature-para">
                  {t.feature.description}
                </p>

                <ul className="feature-list">
                  {t.feature.list.map((item: string, i: number) => (
                    <li key={i}>
                      <span className="firedamage-feature-icon">
                        <FaCheck />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="firedamage-feature-right"
                data-aos="fade-left"
              >
                <div className="compare-container">
                  <ReactCompareSlider
                    itemOne={
                      <ReactCompareSliderImage
                        src="/images/before_fire.jpeg"
                        alt="Before"
                      />
                    }
                    itemTwo={
                      <ReactCompareSliderImage
                        src="/images/after_fire.jpeg"
                        alt="After"
                      />
                    }
                    handle={
                      <ReactCompareSliderHandle
                        buttonStyle={{
                          width: "40px",
                          height: "40px",
                          border: "2px solid #fff",
                        }}
                      />
                    }
                  />

                  <span className="badge before">Before</span>
                  <span className="badge after">After</span>
                </div>
              </div>
            </div>

            <div className="firedamage-divider"></div>

            {/* RELATED */}
            <div className="firedamage-related">
              <h3
                className="firedamage-related-title"
                data-aos="fade-up"
              >
                {t.related.title}
              </h3>

              <div className="firedamage-related-grid">
                {t.related.services.map((service: any, i: number) => (
                  <Link
                    href={service.link}
                    key={i}
                    className="firedamage-related-card"
                  >
                    <img
                      src={
                        i === 0
                          ? "/images/water_new.jpeg"
                          : "/images/construction_new.jpeg"
                      }
                      alt={service.title}
                    />

                    <div className="firedamage-related-overlay">
                      <h4>{service.title}</h4>
                      <span>{t.related.readMore}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}