"use client";

import Image from "next/image";
import "./ServicesSection.css";
import { FaArrowRight } from "react-icons/fa";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useT } from "@/lib/useT";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    img: "/images/marine.jpeg",
    link: "/services/marine-and-ship-cleaning",
  },
  {
    img: "/images/fire_smoke.jpeg",
    link: "/services/fire-and-smoke-damage-restoration",
  },
  {
    img: "/images/water_damage.jpeg",
    link: "/services/water-damage-and-structural-drying",
  },
  {
    img: "/images/construction.jpeg",
    link: "/services/construction-and-surface-preparation",
  },
  {
    img: "/images/industrial_equipment.jpeg",
    link: "/services/industrial-equipment-cleaning",
  },
  {
    img: "/images/electrical.jpeg",
    link: "/services/electrical-and-sensitive-equipment-cleaning",
  },
];

export default function ServicesSection() {
  const t = useT();
  const sectionRef = useRef<HTMLDivElement>(null);

  const data = t.servicesSection;
  const serviceItems = t.services.items;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(
        ".servicesec-header span, .servicesec-header h2, .servicesec-header p",
        {
          y: 40,
          opacity: 0,
          duration: 1.2,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
          },
        }
      );

      gsap.from(".servicesec-card", {
        y: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      gsap.from(".servicesec-btn-wrap", {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="servicesec-section" ref={sectionRef}>
      <div className="container servicesec-inner">

        {/* Heading */}
        <div className="servicesec-header">
          <span className="servicesec-subtitle">{data.subtitle}</span>

          <h2>{data.title}</h2>

          <p>{data.desc}</p>
        </div>

        {/* Services Grid */}
        <div className="servicesec-grid">
          {services.map((service, index) => (
            <Link href={service.link} key={index} className="servicesec-card">

              <Image
                src={service.img}
                alt={serviceItems[index]}
                fill
                className="servicesec-img"
              />

              <div className="servicesec-overlay" />

              <h3>{serviceItems[index]}</h3>

            </Link>
          ))}
        </div>

        {/* Button */}
        <div className="servicesec-btn-wrap">
          <Link href="/services" className="servicesec-btn">
            {data.viewMore}
            <FaArrowRight className="servicesec-btn-icon" />
          </Link>
        </div>

      </div>
    </section>
  );
}