"use client";

import { useEffect, useRef } from "react";
import "./ReviewsSection.css";
import { FaStar } from "react-icons/fa";
import { gsap } from "gsap";
import { Draggable } from "gsap/all";

gsap.registerPlugin(Draggable);

export default function ReviewsSection() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const totalSlides = 2;

  const isMobile = () => window.innerWidth <= 768;

  // ✅ NEXT
  const nextSlide = () => {
    if (isMobile() || !sliderRef.current) return;

    const slideWidth = sliderRef.current.parentElement!.offsetWidth;

    indexRef.current = (indexRef.current + 1) % totalSlides;

    gsap.to(sliderRef.current, {
      x: -indexRef.current * slideWidth,
      duration: 0.6,
      ease: "power3.inOut",
    });
  };

  // ✅ PREV
  const prevSlide = () => {
    if (isMobile() || !sliderRef.current) return;

    const slideWidth = sliderRef.current.parentElement!.offsetWidth;

    indexRef.current =
      (indexRef.current - 1 + totalSlides) % totalSlides;

    gsap.to(sliderRef.current, {
      x: -indexRef.current * slideWidth,
      duration: 0.6,
      ease: "power3.inOut",
    });
  };

  const reviews = [
    {
      text: "Outstanding cleaning results without damaging our equipment. Highly recommended!",
      name: "Aman Singh",
      role: "Plant Manager",
    },
    {
      text: "Very professional team and excellent service. Our machines look brand new.",
      name: "Raj Mehta",
      role: "Operations Head",
    },
    {
      text: "Dry ice blasting saved us downtime and improved efficiency drastically.",
      name: "Simran Kaur",
      role: "Production Supervisor",
    },
    {
      text: "Eco-friendly and highly effective cleaning solution. Great experience!",
      name: "Vikram Sharma",
      role: "Factory Owner",
    },
    {
      text: "No residue, no mess. Exactly what we needed for sensitive equipment.",
      name: "Neha Verma",
      role: "Quality Manager",
    },
    {
      text: "Fast, safe, and reliable. Will definitely use again.",
      name: "Harpreet Gill",
      role: "Maintenance Lead",
    },
  ];

useEffect(() => {
  if (!sliderRef.current) return;

  // ❌ STOP GSAP on mobile
  if (window.innerWidth <= 768) return;

  const slider = sliderRef.current;
  const slideWidth = slider.parentElement!.offsetWidth;

  const draggable = Draggable.create(slider, {
    type: "x",
    edgeResistance: 0.9,
    inertia: false,

    bounds: {
      minX: -slideWidth * (totalSlides - 1),
      maxX: 0,
    },

    onDragEnd: function () {
      const newIndex = Math.round(Math.abs(this.x) / slideWidth);

      indexRef.current = newIndex;

      gsap.to(slider, {
        x: -newIndex * slideWidth,
        duration: 0.5,
        ease: "power3.out",
      });
    },
  });

  return () => {
    draggable[0].kill();
  };
}, []);
  return (
    <section className="reviews-section">
      <div className="reviews-container">

        {/* HEADER */}
        <div className="reviews-header">
          <div>
            <span className="reviews-small">What Our Clients Say</span>
            <h2 className="reviews-big">Client Testimonials</h2>
          </div>

          <div className="reviews-arrows">
            <button onClick={prevSlide}>‹</button>
            <button onClick={nextSlide}>›</button>
          </div>
        </div>

        {/* SLIDER */}
        <div className="reviews-slider-wrapper">
          <div className="reviews-slider" ref={sliderRef}>

            {/* SLIDE 1 */}
            <div className="reviews-slide">
              {reviews.slice(0, 3).map((item, i) => (
                <div className="review-card" key={i}>
                  <div className="review-top">
                    <div className="stars">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                    <img src="/images/google-reviews.png" alt="google" />
                  </div>

                  <p className="review-text">"{item.text}"</p>

                  <div className="review-user">
                    <h4>{item.name}</h4>
                    <span>{item.role}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* SLIDE 2 */}
            <div className="reviews-slide">
              {reviews.slice(3, 6).map((item, i) => (
                <div className="review-card" key={i}>
                  <div className="review-top">
                    <div className="stars">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                    <img src="/images/google-reviews.png" alt="google" />
                  </div>

                  <p className="review-text">"{item.text}"</p>

                  <div className="review-user">
                    <h4>{item.name}</h4>
                    <span>{item.role}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}