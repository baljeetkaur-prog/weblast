"use client";

import "./FaqPage.css";
import { useEffect, useState } from "react";
import { FaChevronRight, FaChevronDown } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import { useT } from "@/lib/useT";

export default function FaqPage() {
  const t = useT().faqPage;

  const [activeLeft, setActiveLeft] = useState<number | null>(0);
  const [activeRight, setActiveRight] = useState<number | null>(0);
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);

    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const toggleLeft = (index: number) => {
    if (isMobile) {
      setActiveIndex(activeIndex === index ? null : index);
    } else {
      setActiveLeft(activeLeft === index ? null : index);
    }
  };

  const toggleRight = (index: number) => {
    const actualIndex = index + 7;

    if (isMobile) {
      setActiveIndex(activeIndex === actualIndex ? null : actualIndex);
    } else {
      setActiveRight(activeRight === index ? null : index);
    }
  };

  useEffect(() => {
    if (isMobile) {
      setActiveIndex(0);
    }
  }, [isMobile]);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <>
      {/* ===== Banner ===== */}
      <section className="faq-banner">
        <div className="faq-overlay"></div>

        <div className="faq-banner-container">
          <h1 className="faq-title" data-aos="fade-up">
            {t.banner.title}
          </h1>

          <div className="faq-breadcrumb" data-aos="fade-up" data-aos-delay="150">
            <a href="/">{t.banner.breadcrumbHome}</a>
            <span> / </span>
            <span>{t.banner.breadcrumbCurrent}</span>
          </div>
        </div>
      </section>

      {/* ===== Top FAQ Grid ===== */}
      <section className="faq-section">
        <div className="faq-container">
          {t.topFaqs.map((item: any, index: number) => (
            <div
              className="faq-box"
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="faq-q-icon">Q</div>

              <div className="faq-content">
                <h4>{item.q}</h4>
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="faq-divider"></div>

        {/* ===== Accordion ===== */}
        <div className="faq-accordion">

          {/* MOBILE */}
          {isMobile &&
            t.accordionFaqs.map((item: any, index: number) => (
              <div className="faq-accordion-item" key={index}>
                <div
                  className="faq-accordion-question"
                  onClick={() =>
                    setActiveIndex(activeIndex === index ? null : index)
                  }
                >
                  <span>{item.q}</span>
                  {activeIndex === index ? (
                    <FaChevronDown />
                  ) : (
                    <FaChevronRight />
                  )}
                </div>

                <div
                  className={`faq-accordion-answer ${
                    activeIndex === index ? "open" : ""
                  }`}
                >
                  <p>{item.a}</p>
                </div>
              </div>
            ))}

          {/* DESKTOP LEFT */}
          {!isMobile && (
            <>
              <div className="faq-accordion-col">
                {t.accordionFaqs.slice(0, 7).map((item: any, index: number) => (
                  <div className="faq-accordion-item" key={index}>
                    <div
                      className="faq-accordion-question"
                      onClick={() => toggleLeft(index)}
                    >
                      <span>{item.q}</span>
                      {activeLeft === index ? (
                        <FaChevronDown />
                      ) : (
                        <FaChevronRight />
                      )}
                    </div>

                    <div
                      className={`faq-accordion-answer ${
                        activeLeft === index ? "open" : ""
                      }`}
                    >
                      <p>{item.a}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* DESKTOP RIGHT */}
              <div className="faq-accordion-col">
                {t.accordionFaqs.slice(7, 14).map((item: any, index: number) => (
                  <div className="faq-accordion-item" key={index}>
                    <div
                      className="faq-accordion-question"
                      onClick={() => toggleRight(index)}
                    >
                      <span>{item.q}</span>
                      {activeRight === index ? (
                        <FaChevronDown />
                      ) : (
                        <FaChevronRight />
                      )}
                    </div>

                    <div
                      className={`faq-accordion-answer ${
                        activeRight === index ? "open" : ""
                      }`}
                    >
                      <p>{item.a}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}