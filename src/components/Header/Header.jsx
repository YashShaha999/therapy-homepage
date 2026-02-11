import React from "react";
import styles from "./Header.module.css";
import { Sun, ArrowRight, Shield, Heart, Users } from "lucide-react";

function Header() {
  return (
    <header className={styles.header} role="banner">
      <div className={styles.container}>
        {/* Professional Credential */}
        <div className={styles.credentialBadge}>
          <Shield size={16} />
          <span>Licensed Clinical Psychologist • PsyD</span>
        </div>

        <h1 className={styles.title}>
          Therapy for <span className={styles.highlight}>Anxiety & Trauma</span>{" "}
          in Santa Monica
        </h1>

        <p className={styles.subtitle}>
          I'm Dr. Maya Reynolds, a Santa Monica therapist specializing in
          anxiety, trauma, burnout, and perfectionism for adults. Offering warm,
          evidence-based therapy with CBT, EMDR, and mindfulness approaches—both
          in-person and online.
        </p>

        {/* Features */}
        <div className={styles.features}>
          <div className={styles.feature}>
            <Heart size={20} className={styles.featureIcon} />
            <span>Warm & Collaborative Approach</span>
          </div>
          <div className={styles.feature}>
            <Users size={20} className={styles.featureIcon} />
            <span>Adults & Professionals</span>
          </div>
          <div className={styles.feature}>
            <Shield size={20} className={styles.featureIcon} />
            <span>Evidence-Based Methods</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className={styles.ctaContainer}>
          <a
            href="#contact"
            className={`${styles.ctaButton} ${styles.primaryCta}`}
            aria-label="Schedule a free 15-minute consultation"
          >
            <span>Start with a Free Consultation</span>
            <ArrowRight size={20} className={styles.ctaIcon} />
          </a>

          <a
            href="#services"
            className={`${styles.ctaButton} ${styles.secondaryCta}`}
            aria-label="Learn about therapy services"
          >
            Learn About My Approach
          </a>
        </div>

        {/* Trust Indicators */}
        <div className={styles.trustIndicators}>
          <div className={styles.trustItem}>
            <div className={styles.trustDot}></div>
            <span>✓ Licensed in California</span>
          </div>
          <div className={styles.trustItem}>
            <div className={styles.trustDot}></div>
            <span>✓ In-Person & Telehealth</span>
          </div>
          <div className={styles.trustItem}>
            <div className={styles.trustDot}></div>
            <span>✓ Safe & Confidential</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollText}>Explore Services</div>
        <div className={styles.scrollArrow}></div>
      </div>

      {/* Wave Divider */}
      <div className={styles.waveDivider}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </header>
  );
}

export default Header;
