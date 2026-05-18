"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaArrowRight,
  FaBars,
  FaTimes,
  FaChevronDown,
} from "react-icons/fa";
import { usePathname } from "next/navigation";
import "./Navbar.css";
import { useLanguage } from "@/app/context/LanguageContext";
import { useT } from "@/lib/useT";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const { lang } = useLanguage();
  const t = useT();

  const closeSidebar = () => setIsOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services = t.services.items;

  return (
    <>
      {/* Topbar */}
       <div className="header-wrapper">
      <div className="topbar">
        <div className="container topbar-inner">

          <div className="topbar-left">
            <FaMapMarkerAlt className="icon" />
            <a
              href="https://www.google.com/maps?q=New+Zealand"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.topbar.location}
            </a>
          </div>

          <div className="topbar-right">

            <a href="tel:+642040660069" className="topbar-item">
              <FaPhoneAlt className="icon" />
              <span>+64 2040660069</span>
            </a>

            <a href="mailto:info@weblast.co.nz" className="topbar-item">
              <FaEnvelope className="icon" />
              <span>info@weblast.co.nz</span>
            </a>

            <div className="topbar-lang">
              <LanguageSwitcher />
            </div>

          </div>
        </div>
      </div>

      {/* Navbar */}
      <div className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container navbar-inner">

          <div className="logo">
            <Link href="/">
              <Image
                src="/images/weblastlogo_final.png"
                alt="Logo"
                width={150}
                height={50}
              />
            </Link>
          </div>

          <div className="nav-right">

            <ul className="nav-links">

              <li className={pathname === "/" ? "active" : ""}>
                <Link href="/">{t.nav.home}</Link>
              </li>

              <li className={pathname === "/about" ? "active" : ""}>
                <Link href="/about">{t.nav.about}</Link>
              </li>

              {/* SERVICES DROPDOWN (ALL 9 INCLUDED) */}
              <li className={`dropdown ${pathname === "/services" ? "active" : ""}`}>

                <div className="dropdown-title">
                  <Link href="/services">
                    {t.nav.services}
                  </Link>
                  <FaChevronDown className="dropdown-icon" />
                </div>

                <ul className="dropdown-menu">
                  <li><Link href="/services/marine-and-ship-cleaning">{services[0]}</Link></li>
                  <li><Link href="/services/fire-and-smoke-damage-restoration">{services[1]}</Link></li>
                  <li><Link href="/services/water-damage-and-structural-drying">{services[2]}</Link></li>
                  <li><Link href="/services/construction-and-surface-preparation">{services[3]}</Link></li>
                  <li><Link href="/services/industrial-equipment-cleaning">{services[4]}</Link></li>
                  <li><Link href="/services/automotive-and-transport-cleaning">{services[5]}</Link></li>
                  <li><Link href="/services/electrical-and-sensitive-equipment-cleaning">{services[6]}</Link></li>
                  <li><Link href="/services/food-and-beverage-industry-cleaning">{services[7]}</Link></li>
                  <li><Link href="/services/printing-and-manufacturing-equipment-cleaning">{services[8]}</Link></li>
                </ul>

              </li>

              <li><Link href="/blogs">{t.nav.blogs}</Link></li>
              <li><Link href="/faq">{t.nav.faq}</Link></li>
              <li><Link href="/gallery">{t.nav.gallery}</Link></li>
              <li><Link href="/contact">{t.nav.contact}</Link></li>

            </ul>

            <div className="flex items-center gap-4">

              <Link href="/get-quote">
                <button className="cta-btn">
                  {t.nav.quote}
                  <FaArrowRight className="cta-icon" />
                </button>
              </Link>

            </div>

          </div>

          <div className="hamburger" onClick={() => setIsOpen(true)}>
            <FaBars />
          </div>

        </div>
      </div>
      </div>

      {/* Sidebar */}
      <div className={`sidebar ${isOpen ? "open" : ""}`}>

        <div className="sidebar-header">
          <Image src="/images/weblastlogo_final.png" alt="Logo" width={140} height={40} />
          <FaTimes onClick={() => setIsOpen(false)} />
        </div>

        <div className="sidebar-content">

    <ul>
  <li><Link href="/" onClick={closeSidebar}>{t.nav.home}</Link></li>
  <li><Link href="/about" onClick={closeSidebar}>{t.nav.about}</Link></li>
  <li><Link href="/services" onClick={closeSidebar}>{t.nav.services}</Link></li>
  <li><Link href="/blogs" onClick={closeSidebar}>{t.nav.blogs}</Link></li>
  <li><Link href="/faq" onClick={closeSidebar}>{t.nav.faq}</Link></li>
  <li><Link href="/gallery" onClick={closeSidebar}>{t.nav.gallery}</Link></li>
  <li><Link href="/contact" onClick={closeSidebar}>{t.nav.contact}</Link></li>
</ul>

          <Link href="/get-quote" onClick={closeSidebar}>
            <button className="cta-btn sidebar-btn">
              {t.nav.quote}
              <FaArrowRight />
            </button>
          </Link>

        </div>
      </div>

      {isOpen && <div className="overlay" onClick={closeSidebar} />}
    </>
  );
}