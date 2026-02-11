import React from "react";
import styles from "./Footer.module.css";
import { Shield, Heart, Mail, Phone, MapPin } from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.waveDivider}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className={styles.container}>
        {/* Main Footer Content */}
        <div className={styles.mainContent}>
          <div className={styles.brandSection}>
            <div className={styles.brand}>
              <Shield size={24} className={styles.brandIcon} />
              <div>
                <h2 className={styles.brandName}>Dr. Maya Reynolds, PsyD</h2>
                <p className={styles.brandTitle}>
                  Licensed Clinical Psychologist
                </p>
              </div>
            </div>
            <p className={styles.brandDescription}>
              Providing warm, evidence-based therapy for anxiety, trauma,
              burnout, and perfectionism in Santa Monica, CA.
            </p>
          </div>

          {/* Quick Links */}
          <div className={styles.linksSection}>
            <h3 className={styles.linksTitle}>Quick Links</h3>
            <ul className={styles.linksList}>
              <li>
                <a href="#about" className={styles.link}>
                  About Me
                </a>
              </li>
              <li>
                <a href="#services" className={styles.link}>
                  My Services
                </a>
              </li>
              <li>
                <a href="#approach" className={styles.link}>
                  My Approach
                </a>
              </li>
              <li>
                <a href="#office" className={styles.link}>
                  My Office
                </a>
              </li>
              <li>
                <a href="#contact" className={styles.link}>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className={styles.contactSection}>
            <h3 className={styles.contactTitle}>Contact Info</h3>
            <div className={styles.contactItems}>
              <div className={styles.contactItem}>
                <MapPin size={16} />
                <span>123rd Street 45 W, Santa Monica, CA 90401</span>
              </div>
              <div className={styles.contactItem}>
                <Mail size={16} />
                <span>consult@drmayareynolds.example.com</span>
              </div>
              <div className={styles.contactItem}>
                <Shield size={16} />
                <span>Licensed in California • PSY12345</span>
              </div>
            </div>
          </div>

          {/* Specialties */}
          <div className={styles.specialtiesSection}>
            <h3 className={styles.specialtiesTitle}>Specialties</h3>
            <div className={styles.specialtiesList}>
              <span className={styles.specialty}>Anxiety Therapy</span>
              <span className={styles.specialty}>Trauma & EMDR</span>
              <span className={styles.specialty}>Burnout Counseling</span>
              <span className={styles.specialty}>Perfectionism</span>
              <span className={styles.specialty}>CBT</span>
              <span className={styles.specialty}>Mindfulness</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className={styles.divider}></div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <div className={styles.copyright}>
            <Heart size={16} className={styles.heartIcon} />
            <span>
              © {currentYear} Dr. Maya Reynolds, PsyD. All rights reserved.
            </span>
          </div>

          <div className={styles.legal}>
            <span className={styles.legalText}>
              Licensed Clinical Psychologist • Santa Monica, CA
            </span>
            <span className={styles.separator}>•</span>
            <span className={styles.legalText}>
              In-Person & Telehealth Available
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
