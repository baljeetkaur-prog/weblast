"use client";

import { useEffect, useRef } from "react";
import "./UsageSection.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function UsageSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(
        ".usagesec-glass span, .usagesec-glass h2, .usagesec-glass p",
        {
          y: 40,
          opacity: 0,
          duration: 1.2,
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
    <section className="usagesec-section" ref={sectionRef}>
      {/* Overlay */}
      <div className="usagesec-overlay" />

      <div className="container usagesec-inner">
        <div className="usagesec-glass">
         <span className="usagesec-subtitle">
  Where It’s Used
</span>

<h2>
  Versatile Applications Across Key Industries
</h2>

<p>
  Dry ice blasting is widely used across industries that demand precision,
  safety, and non-destructive cleaning. From heavy industrial equipment and
  manufacturing systems to sensitive electrical components, it effectively
  removes contaminants without causing wear or introducing moisture.
</p>

<p>
  It plays a vital role in restoring surfaces after fire and smoke damage,
  preparing construction materials, and maintaining hygiene standards in
  food-grade environments. Its residue-free and environmentally friendly
  nature makes it an ideal solution for operations where downtime, cleanliness,
  and equipment longevity are essential.
</p>
        </div>
      </div>
    </section>
  );
}