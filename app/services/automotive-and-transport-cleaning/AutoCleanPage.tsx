"use client";

import { FaChevronRight, FaPhoneAlt } from "react-icons/fa";
import "./AutoClean.css";
import Link from "next/link";
import { FaCheck } from "react-icons/fa";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import AOS from "aos";
import toast from "react-hot-toast";
import "aos/dist/aos.css";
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

export default function AutoCleanPage() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  const t = useServiceT("automotive");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "Automotive & Transport Cleaning",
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

    // 1️⃣ Your backend (database / admin panel)
    const backendRequest = fetch("/api/callback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    // 2️⃣ Formspree (email delivery backup)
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
        service: "Automotive & Transport Cleaning",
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

  const sidebarLinks = [
    "/services/marine-and-ship-cleaning",
    "/services/fire-and-smoke-damage-restoration",
    "/services/water-damage-and-structural-drying",
    "/services/construction-and-surface-preparation",
    "/services/industrial-equipment-cleaning",
    "/services/electrical-and-sensitive-equipment-cleaning",
    "/services/food-and-beverage-industry-cleaning",
    "/services/printing-and-manufacturing-equipment-cleaning",
  ];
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
    <div className="autoclean">

      {/* ===== Banner ===== */}
      <div className="autoclean-banner">
        <div className="autoclean-overlay" />

        <div className="autoclean-container">
          <h1 className="autoclean-title" data-aos="fade-up">
            {t.banner.title}
          </h1>

          <div className="autoclean-breadcrumb" data-aos="fade-up" data-aos-delay="150">
            <Link href="/">{t.banner.breadcrumbHome}</Link>
            <span> / </span>
            <Link href="/services">{t.banner.breadcrumbServices}</Link>
            <span> / {t.banner.title}</span>
          </div>
        </div>
      </div>

      {/* ===== Section ===== */}
      <section className="autoclean-section">
        <div className="autoclean-inner">

          {/* LEFT */}
          <div className="autoclean-left">

            <div className="autoclean-box">
              <h3>{t.sidebar.title}</h3>

              <ul>
                {t.sidebar.services.map((service: string, i: number) => (
                  <li key={i}>
                    <Link href={sidebarLinks[i]}>
                      <FaChevronRight className="marine-list-icon" />
                      {service}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="autoclean-box contact-box">
              <img src="/images/contact_girl.jpg" alt="contact" />

              <h4>{t.contactBox.title}</h4>
              <p>{t.contactBox.text}</p>

              <Link href="/contact" className="autoclean-contact-btn">
                <FaPhoneAlt className="autoclean-btn-icon" />
                {t.contactBox.button}
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          <div className="autoclean-right">

            <h2 data-aos="fade-up">{t.content.title}</h2>

            {t.content.paragraphs.map((para: string, i: number) => (
              <p key={i} data-aos="fade-up" data-aos-delay={100 * (i + 1)}>
                {para}
              </p>
            ))}

            <div className="autoclean-images" data-aos="zoom-in" data-aos-delay="150">
              <img src="/images/automative1.jpeg" alt="" />
              <img src="/images/automotive2_new.jpeg" alt="" />
            </div>

            <div className="autoclean-divider"></div>

            {/* ===== Callback ===== */}
            <div className="autoclean-callback">
              <h3 className="autoclean-callback-title">
                {t.callback.title}
              </h3>

              <div className="autoclean-callback-box">

                <form className="autoclean-callback-form" onSubmit={handleSubmit}>

                  <div className="autoclean-callback-row">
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

                  <div className="autoclean-callback-row">
                    <input
                      type="tel"
                      name="phone"
                      placeholder={t.callback.phone}
                      value={formData.phone}
                      onChange={handleChange}
                    />

                    <button
                      type="submit"
                      className="autoclean-callback-btn"
                      disabled={loading}
                    >
                      <FaPhoneAlt className="autoclean-callback-icon" />
                      {loading ? t.callback.loading : t.callback.button}
                    </button>
                  </div>

                </form>

              </div>
            </div>

            {/* ===== FEATURE ===== */}
            <div className="autoclean-feature">

              <div className="autoclean-feature-left" data-aos="fade-right">
                <h3 className="autoclean-feature-title">
                  {t.feature.title}
                </h3>

                <p className="autoclean-feature-para">
                  {t.feature.description}
                </p>

                <ul className="feature-list">
                  {t.feature.list.map((item: string, i: number) => (
                    <li key={i}>
                      <span className="autoclean-feature-icon"><FaCheck /></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="autoclean-feature-right" data-aos="fade-left">
                <div className="compare-container">

                  <ReactCompareSlider
                    itemOne={<ReactCompareSliderImage src="/images/before_auto.jpeg" alt="Before" />}
                    itemTwo={<ReactCompareSliderImage src="/images/after_auto.jpeg" alt="After" />}
                    handle={
                      <ReactCompareSliderHandle
                        buttonStyle={{
                          width: "40px",
                          height: "40px",
                          border: "2px solid #fff",
                          boxShadow: "0 0 5px rgba(0,0,0,0.2)",
                        }}
                      />
                    }
                  />

                  <span className="badge before">Before</span>
                  <span className="badge after">After</span>

                </div>
              </div>

            </div>

            <div className="autoclean-divider"></div>

            {/* ===== Related ===== */}
            <div className="autoclean-related">

              <h3 className="autoclean-related-title" data-aos="fade-up">
                {t.related.title}
              </h3>

              <div className="autoclean-related-grid">

                {t.related.services.map((service: any, index: number) => (
                  <Link href={service.link} key={index}>
                    <div className="autoclean-related-card" data-aos="fade-up" data-aos-delay={index * 100}>
                      <img
                        src={
                          index === 0
                            ? "/images/about-img.jpeg"
                            : "/images/foodservice.jpeg"
                        }
                        alt={service.title}
                      />

                      <div className="autoclean-related-overlay">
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