"use client";

import { useEffect, useState } from "react";
import { FaWhatsapp, FaArrowUp, FaChevronUp } from "react-icons/fa";
import "./FloatingButtons.css";

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  // Show button after scroll
  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="floating-container">
      {/* WhatsApp */}
      <a
        href="https://wa.me/642040660069"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn whatsapp"
      >
        <FaWhatsapp />
      </a>

      {/* Scroll to top */}
{showTop && (
  <button className="floating-btn top" onClick={scrollToTop}>
    <div className="chevron-double">
      <FaChevronUp />
      <FaChevronUp className="second" />
    </div>
  </button>
)}
    </div>
  );
}