"use client";

import { useEffect, useRef } from "react";
import "./CtaMid.css";
import { FaArrowRight } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export default function CtaMid() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate only small text and heading
      gsap.from(".ctamid-small, .ctamid-big", {
        y: 50,
        opacity: 0,
        duration: 1.5,
        stagger: 0.3,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="ctamid-section" ref={sectionRef}>
      <div className="ctamid-overlay">
        <div className="ctamid-container">
          <span className="ctamid-small">
            Get Started Today
          </span>

          <h2 className="ctamid-big">
            Experience the Power of Dry Ice Blasting <br />
            No Damage, No Downtime
          </h2>

       <Link href="/contact" className="ctamid-btn">
  Send a Message
  <FaArrowRight className="ctamid-icon" />
</Link>
        </div>
      </div>
    </section>
  );
}