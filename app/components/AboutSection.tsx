"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import "./AboutSection.css";
import { FaArrowRight } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";
import { useT } from "@/lib/useT";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const { lang } = useLanguage();
  const t = useT();
  const sectionRef = useRef<HTMLDivElement>(null);

  const data = t.aboutSection;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".aboutsec-image", {
        x: -100,
        opacity: 0,
        scale: 0.95,
        duration: 2,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      });

      gsap.from(".aboutsec-content", {
        x: 100,
        opacity: 0,
        duration: 2,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      });

      gsap.from(
        ".aboutsec-subtitle, .aboutsec-content h2, .aboutsec-content p, .aboutsec-buttons",
        {
          y: 40,
          opacity: 0,
          duration: 1.6,
          stagger: 0.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="aboutsec-section" ref={sectionRef}>
      <div className="container aboutsec-inner">

        {/* LEFT IMAGE */}
        <div className="aboutsec-image">
          <Image
            src="/images/aboutimg.jpeg"
            alt="About Dry Ice Blasting"
            fill
            className="aboutsec-main-img"
          />

          <div className="aboutsec-badge">
            <Image
              src="/images/google-verified.png"
              alt="Verified"
              width={70}
              height={70}
            />
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="aboutsec-content">

          <span className="aboutsec-subtitle">
            {data.subtitle}
          </span>

          <h2>{data.title}</h2>

          <p>{data.p1}</p>

          <p>{data.p2}</p>

          <div className="aboutsec-buttons">
            <Link href="/about" className="aboutsec-primary-btn">
              {data.btn}
              <FaArrowRight className="aboutsec-btn-icon" />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}