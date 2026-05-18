"use client";

import { FaChevronRight, FaPhoneAlt } from "react-icons/fa";
import "./Marine.css";
import Link from "next/link";
import { FaCheck } from "react-icons/fa";
import dynamic from "next/dynamic";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import { useServiceT } from "@/lib/useServiceT";
import toast from "react-hot-toast";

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

export default function MarinePage() {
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
    service: "Marine & Ship Cleaning",
  });

  const [loading, setLoading] = useState(false);
  const t = useServiceT("marine");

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

    // 1️⃣ Your backend API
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
      body: JSON.stringify(payload),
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
        service: "Marine & Ship Cleaning",
      });
    } else {
      toast.error("Something went wrong!");
    }
  } catch (err) {
    console.error(err);
    toast.error("Error submitting request");
  } finally {
    setLoading(false);
  }
};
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

  return (
    <div className="marine">
      {/* ===== Banner ===== */}
      <div className="marine-banner">
        <div className="marine-overlay" />

        <div className="marine-container">
          <h1 className="marine-title" data-aos="fade-up">
            {t.banner.title}
          </h1>

          <div
            className="marine-breadcrumb"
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
      <section className="marine-section">
        <div className="marine-inner">
          {/* LEFT */}
          <div className="marine-left">
            <div className="marine-box">
              <h3>{t.sidebar.title}</h3>

       <ul>
  {t.sidebar.services.map((service: string, i: number) => {
    const links = [
      "/services/fire-and-smoke-damage-restoration",
      "/services/water-damage-and-structural-drying",
      "/services/construction-and-surface-preparation",
      "/services/industrial-equipment-cleaning",
      "/services/automotive-and-transport-cleaning",
      "/services/electrical-and-sensitive-equipment-cleaning",
      "/services/food-and-beverage-industry-cleaning",
      "/services/printing-and-manufacturing-equipment-cleaning",
    ];

    return (
      <li key={i}>
        <Link href={links[i]}>
          <FaChevronRight className="marine-list-icon" />
          {service}
        </Link>
      </li>
    );
  })}
</ul>
            </div>

            <div className="marine-box contact-box">
              <img src="/images/contact_girl.jpg" alt="contact" />

              <h4>{t.contactBox.title}</h4>
              <p>{t.contactBox.text}</p>

              <Link href="/contact" className="marine-contact-btn">
                <FaPhoneAlt className="marine-btn-icon" />
                {t.contactBox.button}
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          <div className="marine-right">
            <h2 data-aos="fade-up">{t.content.title}</h2>

            {t.content.paragraphs.map((para: string, i: number) => (
              <p key={i} data-aos="fade-up" data-aos-delay={100 * (i + 1)}>
                {para}
              </p>
            ))}

            <div
              className="marine-images"
              data-aos="zoom-in"
              data-aos-delay="150"
            >
              <img src="/images/marine1_new.jpeg" alt="" />
              <img src="/images/marine2_new.jpeg" alt="" />
            </div>

            <div className="marine-divider"></div>

            {/* CALLBACK */}
            <div className="marine-callback">
              <h3 className="marine-callback-title">
                {t.callback.title}
              </h3>

              <div className="marine-callback-box">
                <form
                  className="marine-callback-form"
                  onSubmit={handleSubmit}
                >
                  <div className="marine-callback-row">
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
  {serviceOptions.map((service, i) => (
    <option key={i} value={service}>
      {service}
    </option>
  ))}
</select>
                  </div>

                  <div className="marine-callback-row">
                    <input
                      type="tel"
                      name="phone"
                      placeholder={t.callback.phone}
                      value={formData.phone}
                      onChange={handleChange}
                    />

                    <button
                      type="submit"
                      className="marine-callback-btn"
                      disabled={loading}
                    >
                      <FaPhoneAlt className="marine-callback-icon" />
                      {loading
                        ? t.callback.loading
                        : t.callback.button}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* FEATURE */}
            <div className="marine-feature">
              <div className="marine-feature-left" data-aos="fade-right">
                <h3 className="marine-feature-title">
                  {t.feature.title}
                </h3>

                <p className="marine-feature-para">
                  {t.feature.description}
                </p>

                <ul className="feature-list">
                  {t.feature.list.map((item: string, i: number) => (
                    <li key={i}>
                      <span className="marine-feature-icon">
                        <FaCheck />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="marine-feature-right" data-aos="fade-left">
                <div className="compare-container">
                  <ReactCompareSlider
                    itemOne={
                      <ReactCompareSliderImage
                        src="/images/before_marine.jpeg"
                        alt="Before"
                      />
                    }
                    itemTwo={
                      <ReactCompareSliderImage
                        src="/images/after_marine.jpeg"
                        alt="After"
                      />
                    }
                  />

                  <span className="badge before">Before</span>
                  <span className="badge after">After</span>
                </div>
              </div>
            </div>

            <div className="marine-divider"></div>

            {/* RELATED */}
            <div className="marine-related">
              <h3
                className="marine-related-title"
                data-aos="fade-up"
              >
                {t.related.title}
              </h3>

              <div className="marine-related-grid">
                {t.related.services.map(
                  (service: any, index: number) => (
                    <Link href={service.link} key={index}>
                      <div
                        className="marine-related-card"
                        data-aos="fade-up"
                        data-aos-delay={index * 100}
                      >
                        <img
                          src={
                            index === 0
                              ? "/images/fire_new.jpeg"
                              : "/images/water_new.jpeg"
                          }
                          alt={service.title}
                        />

                        <div className="marine-related-overlay">
                          <h4>{service.title}</h4>
                          <span>{t.related.readMore}</span>
                        </div>
                      </div>
                    </Link>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}