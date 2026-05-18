"use client";

import "./ServicePage.css";
import Link from "next/link";
import Image from "next/image";
import { FaArrowRight, FaPaperPlane } from "react-icons/fa";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useT } from "@/lib/useT";

export default function ServicePage() {
  const t = useT().servicePage;

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <>
      {/* ===== Banner ===== */}
      <section className="servicepage-banner">
        <div className="servicepage-overlay"></div>

        <div className="servicepage-container">
          <h1 className="servicepage-title" data-aos="fade-up">
            {t.banner.title}
          </h1>

          <div
            className="servicepage-breadcrumb"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <Link href="/">{t.banner.breadcrumbHome}</Link>
            <span> / </span>
            <span>{t.banner.title}</span>
          </div>
        </div>
      </section>

      {/* ===== Services Section ===== */}
      <section className="servicepage-section">
        <div className="servicepage-inner">
          {t.services.map((service, index) => (
            <div key={index} className="servicepage-card">

              {/* Image */}
              <div className="servicepage-card-img">
                <Image
                  src={service.img}
                  alt={service.title}
                  fill
                  className="servicepage-img"
                />
              </div>

              {/* Content */}
              <div
                className="servicepage-card-content"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <h3>{service.title}</h3>
                <p>{service.desc}</p>

                <Link href={service.link}>
                  <button className="servicepage-btn">
                    Read More{" "}
                    <FaArrowRight className="servicepage-btn-icon" />
                  </button>
                </Link>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* ===== CTA Section ===== */}
      <section className="servicepage-cta">
        <div className="servicepage-cta-inner">

          <h2 className="servicepage-cta-heading">
            {t.cta.title}
          </h2>

          <Link href="/contact" className="servicepage-cta-btn">
            {t.cta.btn}{" "}
            <FaPaperPlane className="servicepage-btn-icon" />
          </Link>

        </div>
      </section>
    </>
  );
}