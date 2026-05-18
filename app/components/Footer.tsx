"use client";

import Image from "next/image";
import {
  FaArrowRight,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import "./Footer.css";
import Link from "next/link";
import { useT } from "@/lib/useT";

export default function Footer() {
  const t = useT().footer;

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* LEFT */}
        <div className="footer-col footer-about">

          <Link href="/">
            <Image
              src="/images/weblastwhite_final.png"
              alt="logo"
              width={220}
              height={70}
              priority
            />
          </Link>

          <p>{t.about}</p>

          <Link href="/contact" className="footer-btn">
            {t.contactBtn} <FaArrowRight />
          </Link>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-col">
          <h3>{t.quickLinks}</h3>

          <ul className="footer-links">
            <li><FaArrowRight /> <Link href="/">Home</Link></li>
            <li><FaArrowRight /> <Link href="/about">About Us</Link></li>
            <li><FaArrowRight /> <Link href="/services">Services</Link></li>
            <li><FaArrowRight /> <Link href="/blogs">Blogs</Link></li>
            <li><FaArrowRight /> <Link href="/faq">FAQs</Link></li>
            <li><FaArrowRight /> <Link href="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* SERVICES */}
        <div className="footer-col">
          <h3>{t.services}</h3>

          <ul className="footer-links">
            <li><FaArrowRight /> <Link href="/services/industrial-equipment-cleaning">Industrial Equipment Cleaning</Link></li>
            <li><FaArrowRight /> <Link href="/services/fire-and-smoke-damage-restoration">Fire & Smoke Damage Restoration</Link></li>
            <li><FaArrowRight /> <Link href="/services/automotive-and-transport-cleaning">Automotive & Transport Cleaning</Link></li>
            <li><FaArrowRight /> <Link href="/services/construction-and-surface-preparation">Construction & Surface Preparation</Link></li>
            <li><FaArrowRight /> <Link href="/services/electrical-and-sensitive-equipment-cleaning">Electrical Equipment Cleaning</Link></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-col">
          <h3>{t.contact}</h3>

<ul className="footer-contact">

  <li>
    <FaPhoneAlt />
    <a href="tel:+642040660069">
      +64 2040660069
    </a>
  </li>

  <li>
    <FaEnvelope />
    <a href="mailto:info@weblast.co.nz">
      info@weblast.co.nz
    </a>
  </li>

  <li>
    <FaMapMarkerAlt />
    <a
      href="https://www.google.com/maps?q=Christchurch,+New+Zealand"
      target="_blank"
      rel="noopener noreferrer"
    >
      Christchurch, New Zealand
    </a>
  </li>
  <li>
  <FaMapMarkerAlt />
  <a
    href="https://www.google.com/maps?q=Auckland,+New+Zealand"
    target="_blank"
    rel="noopener noreferrer"
  >
    Auckland, New Zealand
  </a>
</li>

</ul>
        </div>

        {/* SOCIAL */}
        <div className="footer-col">
          <h3>{t.follow}</h3>

          <div className="footer-social">
            <span><FaFacebookF /></span>
            <span><FaInstagram /></span>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
        © 2026 WeBlast. All rights reserved.
        </p>
      </div>
    </footer>
  );
}