"use client";

import { useEffect, useRef } from "react";
import {
  FaSearch,
  FaClipboardCheck,
  FaSnowflake,
  FaShieldAlt,
} from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import "./CtaTopSection.css";
import { useLanguage } from "@/app/context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const steps = {
  en: [
    {
      icon: <FaSearch />,
      title: "Site Inspection",
      desc: "We assess surfaces, contaminants, and safety requirements before starting the cleaning process.",
      btn: "Request Inspection",
      link: "/get-quote",
    },
    {
      icon: <FaClipboardCheck />,
      title: "Custom Cleaning Plan",
      desc: "A tailored dry ice blasting strategy is created to ensure safe, efficient, and non-abrasive cleaning.",
      btn: "Request Consultation",
      link: "/contact",
    },
    {
      icon: <FaSnowflake />,
      title: "Dry Ice Blasting",
      desc: "We use advanced dry ice blasting equipment for deep cleaning without water, chemicals, or residue.",
      btn: "See Equipment",
      link: "/about",
    },
    {
      icon: <FaShieldAlt />,
      title: "Safe & Residue-Free Finish",
      desc: "Your equipment is left clean, dry, and ready to use with no secondary waste or downtime.",
      btn: "Get Quote",
      link: "/get-quote",
    },
  ],

  mi: [
    {
      icon: <FaSearch />,
      title: "Te Tirohanga Wāhi",
      desc: "Ka aromatawai mātou i ngā mata me ngā poke i mua i te tīmatanga o te mahi horoi.",
      btn: "Tono Tirohanga",
      link: "/get-quote",
    },
    {
      icon: <FaClipboardCheck />,
      title: "Mahere Horoi Whakaritea",
      desc: "Ka hangaia he mahere horoi motuhake kia haumaru, kia tere, kia kore e kino ngā mata.",
      btn: "Tono Kōrero",
      link: "/contact",
    },
    {
      icon: <FaSnowflake />,
      title: "Horoi Tio Maroke",
      desc: "Ka whakamahia te hangarau tio maroke hei horoi hohonu me te kore wai, kore matū.",
      btn: "Tiro Taputapu",
      link: "/about",
    },
    {
      icon: <FaShieldAlt />,
      title: "Mutunga Haumaru, Kore Toenga",
      desc: "Ka waiho ngā taputapu kia mā, kia maroke, kia rite mō te whakamahi anō.",
      btn: "Tono Utu",
      link: "/get-quote",
    },
  ],
};

export default function CtaTopSection() {
  const { lang } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);

  const currentSteps = steps[lang];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cta-card", {
        opacity: 0,
        y: 100,
        duration: 1.8,
        stagger: 0.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [lang]);

  return (
    <section className="cta-top" ref={sectionRef}>
      <div className="cta-overlay" />

      <div className="container cta-inner">
        {currentSteps.map((step, index) => (
          <Link href={step.link} className="cta-card" key={index}>
            <div className="cta-icon-box">{step.icon}</div>

            <h3>{step.title}</h3>

            <p>{step.desc}</p>

            <span className="cta-btn-link">{step.btn}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}