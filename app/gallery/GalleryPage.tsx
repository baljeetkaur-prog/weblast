"use client";

import "./GalleryPage.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import { FaPlay, FaTimes } from "react-icons/fa";
import { useT } from "@/lib/useT";

export default function GalleryPage() {
  const t = useT().galleryPage;

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  const [filter, setFilter] = useState<"all" | "video" | "image">("all");
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  // ✅ ALL FILES FROM /images (kept static as requested)
  const galleryItems = [
    { type: "video", src: "/images/gallery1.mp4" },
    { type: "video", src: "/images/gallery2.mp4" },
    { type: "video", src: "/images/gallery3.mp4" },
    { type: "video", src: "/images/gallery4.mp4" },
    { type: "video", src: "/images/gallery5.mp4" },

    { type: "image", src: "/images/gallery6.jpeg" },
    { type: "image", src: "/images/gallery7.jpeg" },

    { type: "image", src: "/images/gallery10.jpeg" },
    { type: "image", src: "/images/gallery11.jpeg" },
    { type: "image", src: "/images/gallery13.jpeg" },
  ];

  const filteredItems =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.type === filter);

  return (
    <>
      {/* ===== Banner ===== */}
      <section className="gallery-banner">
        <div className="gallery-overlay"></div>

        <div className="gallery-banner-container">
          <h1 className="gallery-title" data-aos="fade-up">
            {t.banner.title}
          </h1>

          <div
            className="gallery-breadcrumb"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            <a href="/">{t.banner.breadcrumbHome}</a>
            <span> / </span>
            <span>{t.banner.breadcrumbCurrent}</span>
          </div>
        </div>
      </section>

      {/* ===== Gallery Section ===== */}
      <section className="gallery-section">
        <div className="gallery-container">
          <span className="gallery-subtitle" data-aos="fade-up">
            {t.section.subtitle}
          </span>

          <h2 data-aos="fade-up" data-aos-delay="100">
            {t.section.title}
          </h2>

          {/* Filters */}
          <div className="gallery-filters" data-aos="fade-up">
            {t.filters.map((f: any, i: number) => (
              <button
                key={i}
                className={filter === f.value ? "active" : ""}
                onClick={() => setFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="gallery-grid">
            {filteredItems.map((item, index) => (
              <div
                key={index}
                className="gallery-item"
                data-aos="zoom-in"
                data-aos-delay={(index % 3) * 100}
              >
                {item.type === "image" ? (
                  <img src={item.src} alt={`Gallery ${index + 1}`} />
                ) : (
                  <div
                    className="video-thumb"
                    onClick={() => setActiveVideo(item.src)}
                  >
                    <video muted>
                      <source src={item.src} type="video/mp4" />
                    </video>

                    <div className="video-overlay"></div>

                    <div className="play-icon">
                      <FaPlay />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Video Modal */}
        {activeVideo && (
          <div className="video-modal" onClick={() => setActiveVideo(null)}>
            <div
              className="video-modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <span
                className="close-btn"
                onClick={() => setActiveVideo(null)}
              >
                <FaTimes />
              </span>

              <div className="video-wrapper">
                <video controls autoPlay>
                  <source src={activeVideo} type="video/mp4" />
                </video>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}