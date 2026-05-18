"use client";

import "./AboutPage.css";
import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useT } from "@/lib/useT";

import {
  FaTools,
  FaCogs,
  FaLeaf,
  FaUsers,
  FaCheckCircle,
  FaArrowRight,
  FaDollarSign
} from "react-icons/fa";

export default function AboutPage() {
  const t = useT().aboutPage;

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <>
      {/* ===== Banner ===== */}
      <section className="aboutpage-banner">
        <div className="aboutpage-overlay"></div>

        <div className="aboutpage-container">
          <h1 className="aboutpage-title" data-aos="fade-up">
            {t.banner.title}
          </h1>

          <div className="aboutpage-breadcrumb" data-aos="fade-up" data-aos-delay="200">
            <Link href="/">{t.banner.breadcrumbHome}</Link>
            <span> / </span>
            <span>{t.banner.title}</span>
          </div>
        </div>
      </section>

      {/* ===== About Section ===== */}
      <section className="aboutpage-section">
        <div className="aboutpage-inner">

          <div className="aboutpage-content" data-aos="fade-right">
            <span className="aboutpage-subtitle">
              {t.about.subtitle}
            </span>

            <h2>{t.about.title}</h2>

     <p>
  We specialise in delivering high-quality dry ice blasting and advanced
  industrial cleaning solutions tailored to a wide range of industries. As a <strong>NZ owned and operated</strong> business, our services are designed
  to ensure maximum efficiency, safety, and precision while maintaining
  environmentally responsible practices.
</p>
<p>
  Backed by advanced technology and a team of highly skilled professionals, we
  focus on enhancing operational performance and extending the life of your
  equipment. Our approach not only improves cleanliness but also increases
  productivity, reduces maintenance costs, and minimises disruption to your
  operations.
</p>


            <div className="aboutpage-buttons">
              <Link href="/contact">
                <button className="aboutpage-primary-btn">
                  {t.about.btn} <FaArrowRight className="aboutpage-btn-icon" />
                </button>
              </Link>
            </div>
          </div>

          <div className="aboutpage-image" data-aos="fade-left">
            <Image
              src="/images/aboutimgnew.png"
              alt="About"
              fill
              className="aboutpage-main-img"
            />

            <div className="aboutpage-badge">
              <Image
                src="/images/trusted_badge.png"
                alt="Trusted"
                width={200}
                height={200}
              />
            </div>
          </div>

        </div>
      </section>

      {/* ===== Features ===== */}
      <section className="aboutpage-features">
        <div className="aboutpage-features-inner">

          {t.features.items.map((item, i) => (
            <div
              key={i}
              className="aboutpage-feature-card"
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <div className="aboutpage-feature-icon">
                {i === 0 && <FaTools />}
                {i === 1 && <FaCogs />}
                {i === 2 && <FaLeaf />}
                {i === 3 && <FaUsers />}
                {i === 4 && <FaDollarSign />}
                {i === 5 && <FaCheckCircle />}
              </div>

              <div className="aboutpage-feature-content">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* ===== MVV ===== */}
      <section className="aboutpage-mvv">
        <div className="aboutpage-mvv-inner">

          <span className="aboutpage-mvv-subtitle">
            {t.mvv.subtitle}
          </span>

          <h2 className="aboutpage-mvv-title">
            {t.mvv.title}
          </h2>

          <p className="aboutpage-mvv-desc">
            We are driven by a commitment to deliver exceptional industrial
            cleaning solutions that combine innovation, safety, and reliability.
          </p>

          <div className="aboutpage-mvv-cards">

            <div className="aboutpage-mvv-card aboutpage-mvv-card-light">
              <h3>{t.mvv.mission.title}</h3>
              <p>{t.mvv.mission.desc}</p>
            </div>

            <div className="aboutpage-mvv-card aboutpage-mvv-card-dark">
              <h3>{t.mvv.vision.title}</h3>
              <p>{t.mvv.vision.desc}</p>
            </div>

            <div className="aboutpage-mvv-card aboutpage-mvv-card-light">
              <h3>{t.mvv.values.title}</h3>
              <p>{t.mvv.values.desc}</p>
            </div>

          </div>

        </div>
      </section>

      {/* ===== Cold Jet ===== */}
      <section className="aboutpage-coldjet">
        <div className="aboutpage-coldjet-inner">

          <div className="aboutpage-coldjet-image" data-aos="fade-right">
            <Image
              src="/images/machine.png"
              alt="Cold Jet"
              fill
              className="aboutpage-coldjet-img"
            />
          </div>

          <div className="aboutpage-coldjet-content" data-aos="fade-left">

            <span className="aboutpage-coldjet-subtitle">
              {t.coldJet.subtitle}
            </span>

            <h2 className="aboutpage-coldjet-title">
              {t.coldJet.title}
            </h2>

<p>
  At Weblast, we utilise industry-leading Cold Jet dry ice blasting systems to
  deliver superior cleaning performance across a wide range of industries.
  Cold Jet technology is globally recognised for its precision, efficiency,
  and environmentally responsible cleaning process.
</p>

<p>
  These advanced systems use high-density dry ice pellets accelerated through
  compressed air to remove contaminants such as grease, oil, paint, and
  residues without damaging the underlying surface. The process is entirely
  non-abrasive, moisture-free, and chemical-free, making it ideal for sensitive
  equipment and critical industrial environments.
</p>

            <div className="aboutpage-coldjet-btn">
              <Link href="/faq">
                <button>{t.coldJet.btn}</button>
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="aboutpage-cta">
        <div className="aboutpage-cta-inner">

          <div className="aboutpage-cta-image">
            <Image
              src="/images/ctaabout-new.png"
              alt="CTA"
              fill
              className="aboutpage-cta-img"
            />
          </div>

          <div className="aboutpage-cta-content">
            <h2>{t.cta.title}</h2>

    <p>
  Get in touch with our team today to discover how our advanced cleaning
  solutions can improve efficiency, safety, and overall performance across
  your operations.
</p>

            <Link href="/get-quote">
              <button className="aboutpage-cta-btn">
                {t.cta.btn} <FaArrowRight />
              </button>
            </Link>
          </div>

        </div>
      </section>
    </>
  );
}