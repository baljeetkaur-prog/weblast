"use client";

import { useEffect, useRef } from "react";
import { FaArrowRight } from "react-icons/fa";
import dynamic from "next/dynamic";
import "./WhyChoose.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useT } from "@/lib/useT";

gsap.registerPlugin(ScrollTrigger);

export default function WhyChoose() {
  const t = useT(); // ✅ same as ServicesSection
  const data = t.whyChoose;

  const sectionRef = useRef<HTMLDivElement>(null);

  const ReactCompareSlider = dynamic(
    () => import("react-compare-slider").then((mod) => mod.ReactCompareSlider),
    { ssr: false }
  );

  const ReactCompareSliderImage = dynamic(
    () =>
      import("react-compare-slider").then(
        (mod) => mod.ReactCompareSliderImage
      ),
    { ssr: false }
  );

  const ReactCompareSliderHandle = dynamic(
    () =>
      import("react-compare-slider").then(
        (mod) => mod.ReactCompareSliderHandle
      ),
    { ssr: false }
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(
        ".whychoose-small, .whychoose-big, .whychoose-left p",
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

      gsap.from(".whychoose-right", {
        x: 100,
        opacity: 0,
        duration: 2,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="whychoose-section" ref={sectionRef}>
      <div className="whychoose-container">

        {/* LEFT */}
        <div className="whychoose-left">

          <span className="whychoose-small">{data.small1}</span>

          <h2 className="whychoose-big">{data.big1}</h2>

  <p>
  At Weblast, we combine advanced technology with years of hands-on expertise
  to deliver efficient, safe, and environmentally friendly cleaning solutions.
  Our dry ice blasting process is non-abrasive, preserving surfaces while
  effectively removing dirt, grease, mould, and contaminants. We support
  industrial, commercial, and specialised cleaning requirements, ensuring every
  project meets the highest standards of quality and safety.
</p>

<p>
  Our services are designed to minimise downtime, protect valuable equipment,
  and deliver a consistent, high-quality finish. With a strong focus on
  sustainability, we reduce water usage and chemical waste, making our
  solutions both environmentally responsible and cost-effective. From
  small-scale equipment cleaning to large industrial maintenance, Weblast
  delivers tailored solutions that save time, reduce costs, and optimise
  operational efficiency.
</p>

          <Link href="/get-quote" className="whychoose-cta">
            {data.cta1} <FaArrowRight className="whychoose-icon" />
          </Link>
        </div>

        {/* RIGHT */}
        <div className="whychoose-right">
          <div className="compare-container">
            <ReactCompareSlider
              itemOne={<ReactCompareSliderImage src="/images/before.jpeg" alt="Before" />}
              itemTwo={<ReactCompareSliderImage src="/images/after.jpeg" alt="After" />}
              handle={
                <ReactCompareSliderHandle
                  buttonStyle={{
                    width: "40px",
                    height: "40px",
                    border: "2px solid #fff",
                    boxShadow: "0 0 5px rgba(0,0,0,0.2)",
                  }}
                />
              }
            />
            <span className="badge before">Before</span>
            <span className="badge after">After</span>
          </div>
        </div>

      </div>

      {/* SECOND ROW */}
      <div className="whychoose-container second-row">

        <div className="whychoose-right">
          <div className="compare-container">
            <ReactCompareSlider
              itemOne={<ReactCompareSliderImage src="/images/before_wall.jpeg" alt="Before Wall" />}
              itemTwo={<ReactCompareSliderImage src="/images/after_wall.jpeg" alt="After Wall" />}
              handle={
                <ReactCompareSliderHandle
                  buttonStyle={{
                    width: "40px",
                    height: "40px",
                    border: "2px solid #fff",
                    boxShadow: "0 0 5px rgba(0,0,0,0.2)",
                  }}
                />
              }
            />
            <span className="badge before">Before</span>
            <span className="badge after">After</span>
          </div>
        </div>

        <div className="whychoose-left">

          <span className="whychoose-small">{data.small2}</span>

          <h2 className="whychoose-big">{data.big2}</h2>
<p>
  Our advanced dry ice blasting technology removes tough contaminants such as
  soot, grime, and build-up without damaging the underlying surface. Whether
  it’s brick, timber, or industrial materials, we deliver a deep, safe clean
  that restores the original appearance while preserving structural integrity.
  Experience a faster, environmentally responsible solution that delivers
  immediate, visible results.
</p>

<p>
  Unlike traditional cleaning methods, dry ice blasting is non-toxic and
  non-abrasive, making it ideal for delicate surfaces and sensitive
  environments. It eliminates the need for harsh chemicals and excessive
  water, reducing clean-up time and environmental impact. Whether you are
  dealing with fire damage, industrial residue, or surface contamination,
  our process delivers consistent, high-quality results with minimal
  disruption to operations.
</p>

          <Link href="/get-quote" className="whychoose-cta">
            {data.cta2} <FaArrowRight className="whychoose-icon" />
          </Link>

        </div>

      </div>
    </section>
  );
}