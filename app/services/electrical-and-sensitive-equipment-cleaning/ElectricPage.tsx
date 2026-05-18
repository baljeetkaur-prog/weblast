"use client";

import { FaChevronRight, FaPhoneAlt } from "react-icons/fa";
import "./Electric.css";
import Link from "next/link";
import { FaCheck } from "react-icons/fa";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import AOS from "aos";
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

export default function ElectricPage() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  const t = useServiceT("electrical");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "Electrical & Sensitive Equipment Cleaning",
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

    // 1️⃣ Your backend
    const backendRequest = fetch("/api/callback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    // 2️⃣ Formspree email system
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
        service: "Electrical & Sensitive Equipment Cleaning",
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
    "/services/automotive-and-transport-cleaning",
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
    <div className="electric">

      {/* ===== Banner ===== */}
      <div className="electric-banner">
        <div className="electric-overlay" />

        <div className="electric-container">
          <h1 className="electric-title" data-aos="fade-up">
            {t.banner.title}
          </h1>

          <div className="electric-breadcrumb" data-aos="fade-up" data-aos-delay="150">
            <Link href="/">{t.banner.breadcrumbHome}</Link>
            <span> / </span>
            <Link href="/services">{t.banner.breadcrumbServices}</Link>
            <span> / {t.banner.title}</span>
          </div>
        </div>
      </div>

      {/* ===== Section ===== */}
      <section className="electric-section">
        <div className="electric-inner">

          {/* LEFT */}
          <div className="electric-left">

            <div className="electric-box">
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

            <div className="electric-box contact-box">
              <img src="/images/contact_girl.jpg" alt="contact" />

              <h4>{t.contactBox.title}</h4>
              <p>{t.contactBox.text}</p>

              <Link href="/contact" className="electric-contact-btn">
                <FaPhoneAlt className="electric-btn-icon" />
                {t.contactBox.button}
              </Link>
            </div>

          </div>

          {/* RIGHT */}
          <div className="electric-right">

            <h2 data-aos="fade-up">{t.content.title}</h2>

            {t.content.paragraphs.map((para: string, i: number) => (
              <p key={i} data-aos="fade-up" data-aos-delay={100 * (i + 1)}>
                {para}
              </p>
            ))}

            <div className="electric-images" data-aos="zoom-in" data-aos-delay={150}>
              <img src="/images/electrical1_new.jpeg" alt="" />
              <img src="/images/electrical2_new.jpeg" alt="" />
            </div>

            <div className="electric-divider"></div>

            {/* CALLBACK */}
            <div className="electric-callback">

              <h3 className="electric-callback-title">
                {t.callback.title}
              </h3>

              <div className="electric-callback-box">

                <form className="electric-callback-form" onSubmit={handleSubmit}>

                  <div className="electric-callback-row">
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

                  <div className="electric-callback-row">
                    <input
                      type="tel"
                      name="phone"
                      placeholder={t.callback.phone}
                      value={formData.phone}
                      onChange={handleChange}
                    />

                    <button
                      type="submit"
                      className="electric-callback-btn"
                      disabled={loading}
                    >
                      <FaPhoneAlt className="electric-callback-icon" />
                      {loading ? t.callback.loading : t.callback.button}
                    </button>
                  </div>

                </form>

              </div>
            </div>

            {/* FEATURE */}
            <div className="electric-feature">

              <div className="electric-feature-left" data-aos="fade-right">

                <h3 className="electric-feature-title">
                  {t.feature.title}
                </h3>

                <p className="electric-feature-para">
                  {t.feature.description}
                </p>

                <ul className="feature-list">
                  {t.feature.list.map((item: string, i: number) => (
                    <li key={i}>
                      <span className="electric-feature-icon"><FaCheck /></span>
                      {item}
                    </li>
                  ))}
                </ul>

              </div>

              <div className="electric-feature-right" data-aos="fade-left">

                <div className="compare-container">
                  <ReactCompareSlider
                    itemOne={<ReactCompareSliderImage src="/images/before_electrical.jpeg" alt="Before" />}
                    itemTwo={<ReactCompareSliderImage src="/images/after_electrical.jpeg" alt="After" />}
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

            <div className="electric-divider"></div>

            {/* RELATED */}
            <div className="electric-related">

              <h3 className="electric-related-title" data-aos="fade-up">
                {t.related.title}
              </h3>

              <div className="electric-related-grid">

                {t.related.services.map((service: any, index: number) => (
                  <Link href={service.link} key={index}>
                    <div className="electric-related-card" data-aos="fade-up" data-aos-delay={index * 100}>
                      <img
                        src={
                          index === 0
                            ? "/images/foodservice.jpeg"
                            : "/images/printing_new_img.jpeg"
                        }
                        alt={service.title}
                      />

                      <div className="electric-related-overlay">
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