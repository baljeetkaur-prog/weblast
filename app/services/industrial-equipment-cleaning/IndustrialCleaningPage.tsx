"use client";

import { FaChevronRight, FaPhoneAlt, FaCheck } from "react-icons/fa";
import "./IndusClean.css";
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

export default function IndustrialCleaningPage() {
  const t = useServiceT("industrial");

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
  service: "Industrial Equipment Cleaning",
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

    // Backend API request
    const backendRequest = fetch("/api/callback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    // Formspree email request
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
        service: "Industrial Equipment Cleaning",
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
    <div className="indusclean">

      {/* ===== Banner ===== */}
      <div className="indusclean-banner">
        <div className="indusclean-overlay" />

        <div className="indusclean-container">
          <h1 className="indusclean-title" data-aos="fade-up">
            {t.banner.title}
          </h1>

          <div
            className="indusclean-breadcrumb"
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
      <section className="indusclean-section">
        <div className="indusclean-inner">

          {/* LEFT */}
          <div className="indusclean-left">

            <div className="indusclean-box">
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

            <div className="indusclean-box contact-box">
              <img src="/images/contact_girl.jpg" alt="contact" />

              <h4>{t.contactBox.title}</h4>
              <p>{t.contactBox.text}</p>

              <Link href="/contact" className="indusclean-contact-btn">
                <FaPhoneAlt className="indusclean-btn-icon" />
                {t.contactBox.button}
              </Link>
            </div>

          </div>

          {/* RIGHT */}
          <div className="indusclean-right">

            <h2 data-aos="fade-up">{t.content.title}</h2>

            {t.content.paragraphs.map((para: string, i: number) => (
              <p key={i} data-aos="fade-up" data-aos-delay={100 * (i + 1)}>
                {para}
              </p>
            ))}

            {/* IMAGES */}
            <div
              className="indusclean-images"
              data-aos="zoom-in"
              data-aos-delay="150"
            >
              <img src="/images/industrial1_new.jpeg" alt="" />
              <img src="/images/industrial2_new.jpeg" alt="" />
            </div>

            <div className="indusclean-divider"></div>

            {/* CALLBACK */}
            <div className="indusclean-callback">

              <h3 className="indusclean-callback-title">
                {t.callback.title}
              </h3>

              <div className="indusclean-callback-box">

                <form
                  className="indusclean-callback-form"
                  onSubmit={handleSubmit}
                >

                  <div className="indusclean-callback-row">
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

                  <div className="indusclean-callback-row">
                    <input
                      type="tel"
                      name="phone"
                      placeholder={t.callback.fields.phonePlaceholder}
                      value={formData.phone}
                      onChange={handleChange}
                    />

                    <button
                      type="submit"
                      className="indusclean-callback-btn"
                      disabled={loading}
                    >
                      <FaPhoneAlt className="indusclean-callback-icon" />
                      {loading
                        ? t.callback.loading
                        : t.callback.button}
                    </button>
                  </div>

                </form>

              </div>
            </div>

            {/* FEATURE */}
            <div className="indusclean-feature">

              <div
                className="indusclean-feature-left"
                data-aos="fade-right"
              >
                <h3 className="indusclean-feature-title">
                  {t.feature.title}
                </h3>

                <p className="indusclean-feature-para">
                  {t.feature.description}
                </p>

                <ul className="feature-list">
                  {t.feature.list.map((item: string, i: number) => (
                    <li key={i}>
                      <span className="indusclean-feature-icon">
                        <FaCheck />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="indusclean-feature-right"
                data-aos="fade-left"
              >
                <div className="compare-container">
                  <ReactCompareSlider
                    itemOne={
                      <ReactCompareSliderImage
                        src="/images/before_industrial.jpeg"
                        alt="Before"
                      />
                    }
                    itemTwo={
                      <ReactCompareSliderImage
                        src="/images/after_industrial.jpeg"
                        alt="After"
                      />
                    }
                    handle={<ReactCompareSliderHandle />}
                  />

                  <span className="badge before">Before</span>
                  <span className="badge after">After</span>
                </div>
              </div>

            </div>

            <div className="indusclean-divider"></div>

            {/* RELATED */}
            <div className="indusclean-related">

              <h3
                className="indusclean-related-title"
                data-aos="fade-up"
              >
                {t.related.title}
              </h3>

              <div className="indusclean-related-grid">

                {t.related.services.map((service: any, i: number) => (
                  <Link
                    href={service.link}
                    key={i}
                    className="indusclean-related-card"
                  >
                    <img
                      src={service.img}
                      alt={service.title}
                    />

                    <div className="indusclean-related-overlay">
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