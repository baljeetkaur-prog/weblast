"use client";

import { useEffect, useRef, useState } from "react";
import { FaPhoneAlt } from "react-icons/fa";
import "./CallBackSection.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import toast from "react-hot-toast";
import { useT } from "@/lib/useT";

gsap.registerPlugin(ScrollTrigger);

export default function CallBackSection() {
  const t = useT().callBackSection;

  const sectionRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".callback-small, .callback-big, .callback-text", {
        y: 40,
        opacity: 0,
        duration: 1.6,
        stagger: 0.3,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      gsap.from(".callback-left", {
        x: -50,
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

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

const handleSubmit = async (e: any) => {
  e.preventDefault();

  if (!formData.name || !formData.phone || !formData.service) {
    toast.error("Please fill all fields");
    return;
  }

  setLoading(true);

  try {
    const payload = formData;

    // 1️⃣ Your backend (DB / admin / CRM)
    const backendRequest = fetch("/api/callback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    // 2️⃣ Formspree (email delivery)
    const formspreeRequest = fetch("https://formspree.io/f/mbdqepre", {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
      body: new FormData(e.target),
    });

    const [backendRes, formspreeRes] = await Promise.all([
      backendRequest,
      formspreeRequest,
    ]);

    const backendData = await backendRes.json();

    if (backendData?.success || formspreeRes.ok) {
      toast.success("Request submitted successfully!");

      setFormData({
        name: "",
        phone: "",
        service: "",
      });
    } else {
      toast.error("Something went wrong");
    }
  } catch (err) {
    console.error(err);
    toast.error("Error submitting request");
  } finally {
    setLoading(false);
  }
};

  return (
    <section className="callback-section" ref={sectionRef}>
      <div className="callback-overlay"></div>

      <div className="callback-container">

        {/* LEFT */}
        <div className="callback-left">
          <span className="callback-small">{t.small}</span>

          <h2 className="callback-big">{t.title}</h2>

          <p className="callback-text">{t.text}</p>
        </div>

        {/* RIGHT FORM */}
        <div className="callback-right">
          <form className="callback-form" onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder={t.name}
              value={formData.name}
              onChange={handleChange}
            />

            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
            >
              <option value="">{t.select}</option>
                <option>Marine & Ship Cleaning</option>
                 <option>Fire & Smoke Damage Restoration</option>
                  <option>Water Damage & Structural Drying</option>
                    <option>Construction & Surface Preparation</option>
              <option>Industrial Equipment Cleaning</option>
             
              <option>Automotive & Transport Cleaning</option>
            
              <option>Electrical & Sensitive Equipment Cleaning</option>
              <option>Food & Beverage Industry Cleaning</option>
            
              <option>Printing & Manufacturing Equipment Cleaning</option>
            </select>

            <input
              type="tel"
              name="phone"
              placeholder={t.phone}
              value={formData.phone}
              onChange={handleChange}
            />

            <button className="callback-btn" disabled={loading}>
              <FaPhoneAlt />
              {loading ? "Submitting..." : t.button}
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}