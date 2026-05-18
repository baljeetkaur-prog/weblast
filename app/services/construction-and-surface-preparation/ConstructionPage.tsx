"use client";

import { FaChevronRight, FaPhoneAlt, FaCheck } from "react-icons/fa";
import "./Construct.css";
import Link from "next/link";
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
    import("react-compare-slider").then((mod) => mod.ReactCompareSliderImage),
  { ssr: false }
);

const ReactCompareSliderHandle = dynamic(
  () =>
    import("react-compare-slider").then((mod) => mod.ReactCompareSliderHandle),
  { ssr: false }
);

export default function ConstructionPage() {
  const t = useServiceT("construction");

const [formData, setFormData] = useState({
  name: "",
  phone: "",
  service: "Construction & Surface Preparation",
});

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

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

    // 1️⃣ Backend API
    const backendRequest = fetch("/api/callback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    // 2️⃣ Formspree email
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
        service: "Construction & Surface Preparation",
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
    <div className="constructprep">

      {/* ===== Banner ===== */}
      <div className="constructprep-banner">
        <div className="constructprep-overlay" />

        <div className="constructprep-container">
          <h1 className="constructprep-title" data-aos="fade-up">
            {t.banner.title}
          </h1>

          <div className="constructprep-breadcrumb" data-aos="fade-up" data-aos-delay="150">
            <Link href="/">{t.banner.breadcrumbHome}</Link>
            <span> / </span>
            <Link href="/services">{t.banner.breadcrumbServices}</Link>
            <span> / {t.banner.title}</span>
          </div>
        </div>
      </div>

      {/* ===== Section ===== */}
      <section className="constructprep-section">
        <div className="constructprep-inner">

          {/* LEFT */}
          <div className="constructprep-left">

            <div className="constructprep-box">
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

            <div className="constructprep-box contact-box">
              <img src="/images/contact_girl.jpg" alt={t.contactBox.imageAlt} />

              <h4>{t.contactBox.title}</h4>
              <p>{t.contactBox.text}</p>

              <Link href="/contact" className="constructprep-contact-btn">
                <FaPhoneAlt className="constructprep-btn-icon" />
                {t.contactBox.button}
              </Link>
            </div>

          </div>

          {/* RIGHT */}
          <div className="constructprep-right">

            <h2 data-aos="fade-up">{t.content.title}</h2>

            {t.content.paragraphs.map((para: string, i: number) => (
              <p key={i} data-aos="fade-up" data-aos-delay={100 * (i + 1)}>
                {para}
              </p>
            ))}

            <div className="constructprep-images" data-aos="zoom-in" data-aos-delay={150}>
              <img src="/images/construction1_new.jpeg" alt="" />
              <img src="/images/construction2_new.jpeg" alt="" />
            </div>

            <div className="constructprep-divider"></div>

            {/* ===== CALLBACK ===== */}
            <div className="constructprep-callback">

              <h3 className="constructprep-callback-title">
                {t.callback.title}
              </h3>

              <div className="constructprep-callback-box">

                <form className="constructprep-callback-form" onSubmit={handleSubmit}>

                  <div className="constructprep-callback-row">
                    <input
                      type="text"
                      name="name"
                      placeholder={t.callback.fields.namePlaceholder}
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

                  <div className="constructprep-callback-row">
                    <input
                      type="tel"
                      name="phone"
                      placeholder={t.callback.fields.phonePlaceholder}
                      value={formData.phone}
                      onChange={handleChange}
                    />

                    <button
                      type="submit"
                      className="constructprep-callback-btn"
                      disabled={loading}
                    >
                      <FaPhoneAlt className="constructprep-callback-icon" />
                      {loading ? t.callback.loading : t.callback.button}
                    </button>
                  </div>

                </form>

              </div>
            </div>

            {/* ===== FEATURES ===== */}
            <div className="constructprep-feature">

              <div className="constructprep-feature-left" data-aos="fade-right">

                <h3 className="constructprep-feature-title">
                  {t.feature.title}
                </h3>

                <p className="constructprep-feature-para">
                  {t.feature.description}
                </p>

                <ul className="feature-list">
                  {t.feature.list.map((item: string, i: number) => (
                    <li key={i}>
                      <span className="constructprep-feature-icon">
                        <FaCheck />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

              </div>

              <div className="constructprep-feature-right" data-aos="fade-left">

                <div className="compare-container">
                  <ReactCompareSlider
                    itemOne={<ReactCompareSliderImage src="/images/construction_before.jpeg" alt="Before" />}
                    itemTwo={<ReactCompareSliderImage src="/images/construction_after.jpeg" alt="After" />}
                    handle={<ReactCompareSliderHandle />}
                  />

                  <span className="badge before">Before</span>
                  <span className="badge after">After</span>
                </div>

              </div>

            </div>

            <div className="constructprep-divider"></div>

            {/* ===== RELATED ===== */}
            <div className="constructprep-related">

              <h3 className="constructprep-related-title" data-aos="fade-up">
                {t.related.title}
              </h3>

              <div className="constructprep-related-grid">

                {t.related.services.map((service: any, i: number) => (
                  <Link href={service.link} key={i}>
                    <div
                      className="constructprep-related-card"
                      data-aos="fade-up"
                      data-aos-delay={i * 100}
                    >
                      <img src={service.img} alt={service.title} />

                      <div className="constructprep-related-overlay">
                        <h4>{service.title}</h4>
                        <span>{t.related.readMore}</span>
                      </div>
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