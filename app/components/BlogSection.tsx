"use client";

import { useEffect, useRef } from "react";
import { FaArrowRight } from "react-icons/fa";
import "./BlogSection.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { blogs } from "../data/blogs";
import Link from "next/link";
import { useT } from "@/lib/useT";

gsap.registerPlugin(ScrollTrigger);

export default function BlogSection() {
  const t = useT().blogSection;

  const sectionRef = useRef<HTMLDivElement>(null);

  const latestBlogs = [...blogs]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".blog-header span, .blog-header h2", {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      });

      gsap.from(".blog-grid, .blog-btn-wrap", {
        y: 60,
        opacity: 0,
        duration: 1.6,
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
    <section className="blog-section" ref={sectionRef}>
      <div className="blog-container">

        {/* HEADING */}
        <div className="blog-header">
          <span className="blog-small">{t.small}</span>

          <h2 className="blog-big">{t.title}</h2>
        </div>

        {/* CARDS */}
        <div className="blog-grid">
          {latestBlogs.map((blog, i) => (
            <div className="blog-card" key={i}>
              <div className="blog-image">
                <img src={blog.image} alt={blog.title} />
                <span className="blog-date">{blog.date}</span>
              </div>

              <div className="blog-content">
                <h3>{blog.title}</h3>
                <p>{blog.shortDesc}</p>

                <Link href={`/blogs/${blog.slug}`} className="blog-read">
                  Read More <FaArrowRight />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* VIEW MORE BUTTON */}
        <div className="blog-btn-wrap">
          <Link href="/blogs" className="blog-btn">
            {t.viewMore} <FaArrowRight className="blog-btn-icon" />
          </Link>
        </div>

      </div>
    </section>
  );
}