"use client";

import { FaChevronRight, FaPhoneAlt, FaCheck } from "react-icons/fa";
import "./Printing.css";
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

export default function PrintingCleanPage() {
  const t = useServiceT("printing");

const [formData, setFormData] = useState({
  name: "",
  phone: "",
  service: "Printing & Manufacturing Equipment Cleaning",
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
        service: "Printing & Manufacturing Equipment Cleaning",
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

  const sidebarLinks = [
    "/services/marine-and-ship-cleaning",
    "/services/fire-and-smoke-damage-restoration",
    "/services/water-damage-and-structural-drying",
    "/services/construction-and-surface-preparation",
    "/services/industrial-equipment-cleaning",
    "/services/automotive-and-transport-cleaning",
    "/services/electrical-and-sensitive-equipment-cleaning",
    "/services/food-and-beverage-industry-cleaning",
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
    <div className="printingclean">

      {/* ===== Banner ===== */}
      <div className="printingclean-banner">
        <div className="printingclean-overlay" />

        <div className="printingclean-container">
          <h1 className="printingclean-title" data-aos="fade-up">
            {t.banner.title}
          </h1>

          <div className="printingclean-breadcrumb" data-aos="fade-up" data-aos-delay="150">
            <Link href="/">{t.banner.breadcrumbHome}</Link>
            <span> / </span>
            <Link href="/services">{t.banner.breadcrumbServices}</Link>
            <span> / {t.banner.title}</span>
          </div>
        </div>
      </div>

      {/* ===== Section ===== */}
      <section className="printingclean-section">
        <div className="printingclean-inner">

          {/* LEFT */}
          <div className="printingclean-left">

            <div className="printingclean-box">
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

            <div className="printingclean-box contact-box">
              <img src="/images/contact_girl.jpg" alt="contact" />

              <h4>{t.contactBox.title}</h4>
              <p>{t.contactBox.text}</p>

              <Link href="/contact">
                <button className="printingclean-contact-btn">
                  <FaPhoneAlt className="printingclean-btn-icon" />
                  {t.contactBox.button}
                </button>
              </Link>
            </div>

          </div>

          {/* RIGHT */}
          <div className="printingclean-right">

            <h2 data-aos="fade-up">{t.content.title}</h2>

            {t.content.paragraphs.map((para: string, i: number) => (
              <p key={i} data-aos="fade-up" data-aos-delay={100 * (i + 1)}>
                {para}
              </p>
            ))}

            <div className="printingclean-images" data-aos="zoom-in" data-aos-delay={150}>
              <img src="/images/printing1_new.jpeg" alt="" />
              <img src="/images/printing2_new.jpeg" alt="" />
            </div>

            <div className="printingclean-divider"></div>

            {/* CALLBACK */}
            <div className="printingclean-callback">

              <h3 className="printingclean-callback-title">
                {t.callback.title}
              </h3>

              <div className="printingclean-callback-box">

                <form className="printingclean-callback-form" onSubmit={handleSubmit}>

                  <div className="printingclean-callback-row">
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
  <option key={i}>{service}</option>
))}
                    </select>
                  </div>

                  <div className="printingclean-callback-row">
                    <input
                      type="tel"
                      name="phone"
                      placeholder={t.callback.phone}
                      value={formData.phone}
                      onChange={handleChange}
                    />

                    <button
                      type="submit"
                      className="printingclean-callback-btn"
                      disabled={loading}
                    >
                      <FaPhoneAlt className="printingclean-callback-icon" />
                      {loading ? t.callback.loading : t.callback.button}
                    </button>
                  </div>

                </form>

              </div>
            </div>

            {/* FEATURE */}
            <div className="printingclean-feature">

              <div className="printingclean-feature-left" data-aos="fade-right">

                <h3 className="printingclean-feature-title">
                  {t.feature.title}
                </h3>

                <p className="printingclean-feature-para">
                  {t.feature.description}
                </p>

                <ul className="feature-list">
                  {t.feature.list.map((item: string, i: number) => (
                    <li key={i}>
                      <span className="printingclean-feature-icon"><FaCheck /></span>
                      {item}
                    </li>
                  ))}
                </ul>

              </div>

              <div className="printingclean-feature-right" data-aos="fade-left">

                <div className="compare-container">

                  <ReactCompareSlider
                    itemOne={<ReactCompareSliderImage src="/images/before_printing.jpeg" alt="Before" />}
                    itemTwo={<ReactCompareSliderImage src="/images/after_printing.jpeg" alt="After" />}
                    handle={<ReactCompareSliderHandle />}
                  />

                  <span className="badge before">Before</span>
                  <span className="badge after">After</span>

                </div>
              </div>

            </div>

            <div className="printingclean-divider"></div>

            {/* RELATED */}
            <div className="printingclean-related">

              <h3 className="printingclean-related-title" data-aos="fade-up">
                {t.related.title}
              </h3>

              <div className="printingclean-related-grid">

                {t.related.services.map((service: any, index: number) => (
                  <Link href={service.link} key={index}>
                    <div
                      className="printingclean-related-card"
                      data-aos="fade-up"
                      data-aos-delay={index * 100}
                    >
                      <img
                        src={
                          index === 0
                            ? "/images/marine_new.jpeg"
                            : "/images/fire_new.jpeg"
                        }
                        alt={service.title}
                      />

                      <div className="printingclean-related-overlay">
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