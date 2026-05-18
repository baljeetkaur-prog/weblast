"use client";

import { useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import "./Carousel.css";
import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";
import { useT } from "@/lib/useT";

export default function Carousel() {
  const { lang } = useLanguage();
  const t = useT();

  const slides = t.carousel.slides;

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState("right");

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection("right");
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 7000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const handleDotClick = (index: number) => {
    setDirection(index > current ? "right" : "left");
    setCurrent(index);
  };

  return (
    <section className="carousel">

      <video
        className="carousel-video"
        src="/images/bgvideo.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="carousel-overlay" />

     <div className="carousel-content container">

  <div className={`carousel-text slide-${direction}`}>
    <p className="carousel-subtitle">{slides[current].subtitle}</p>

    <h1 className="carousel-title">{slides[current].title}</h1>

    <p className="carousel-desc">{slides[current].desc}</p>
  </div>

 <div className="carousel-buttons-wrapper">

 <div className="carousel-buttons">

  <Link href="/get-quote" className="cta-btn">
    {t.carousel.cta1}
    <FaArrowRight className="cta-icon" />
  </Link>

  <div className="services-wrapper">
    <Link href="/services" className="secondary-btn">
      {t.carousel.cta2}
    </Link>

    <img
      src="/images/trusted_badge.png"
      alt="Trusted Badge"
      className="trusted-badge-nav"
    />
  </div>

</div>



</div>

</div>

      <div className="carousel-dots">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`dot ${current === index ? "active" : ""}`}
            onClick={() => handleDotClick(index)}
          />
        ))}
      </div>

    </section>
  );
}