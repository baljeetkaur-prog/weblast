"use client";

import { useEffect, useRef } from "react";
import "./ProcessSection.css";
import {
  FaPhoneAlt,
  FaClipboardList,
  FaSnowflake,
  FaCheckCircle,
} from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/app/context/LanguageContext";
import { translations } from "@/lib/translations";

gsap.registerPlugin(ScrollTrigger);

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();

  const t = translations[lang].processSection;

  const icons = [
    <FaPhoneAlt />,
    <FaClipboardList />,
    <FaSnowflake />,
    <FaCheckCircle />,
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".processsec-header > *", {
        y: 30,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      });

      gsap.from(".processsec-card > *", {
        y: 30,
        opacity: 0,
        stagger: 0.15,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="processsec-section" ref={sectionRef}>
      <div className="container processsec-inner">

        {/* Header */}
        <div className="processsec-header">
          <span className="processsec-subtitle">{t.subtitle}</span>
          <h2>{t.title}</h2>
          <p>{t.desc}</p>
        </div>

        {/* Steps */}
        <div className="processsec-grid">
          {t.steps.map((item: any, index: number) => (
            <div className="processsec-card" key={index}>
              <div className="processsec-icon">{icons[index]}</div>
              <span className="processsec-step">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}