import React from "react";
import styles from "./About.module.css";
import { Users, Brain, Heart } from "lucide-react";

function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.container}>
        <div className={styles.headerSection}>
          <span className={styles.sectionLabel}>About My Practice</span>
          <h2 className={styles.title}>
            A Warm, Grounded Approach to{" "}
            <span className={styles.highlight}>Therapy in Santa Monica</span>
          </h2>
          <p className={styles.intro}>
            Creating a safe space for healing, growth, and meaningful change
          </p>
        </div>

        <div className={styles.contentGrid}>
          <div className={styles.mainContent}>
            <p className={styles.text}>
              I'm Dr. Maya Reynolds, a licensed clinical psychologist supporting
              adults in Santa Monica who feel overwhelmed by anxiety, stress, or
              the lingering effects of past experiences. Many of the people I
              work with are thoughtful, high‑achieving, and self‑aware—yet
              internally feel exhausted, stuck in overthinking, or emotionally
              on edge.
            </p>

            <p className={styles.text}>
              My work focuses on anxiety, panic, trauma, and burnout. Clients
              often describe feeling "functional" on the outside while quietly
              managing constant worry, tension in their body, difficulty
              sleeping, or a sense of always bracing for something to go wrong.
              Therapy becomes a space to slow down, reconnect, and feel more
              regulated in your daily life.
            </p>

            <div className={styles.specialties}>
              <div className={styles.specialtyItem}>
                <Brain size={20} />
                <span>Cognitive-Behavioral Therapy (CBT)</span>
              </div>
              <div className={styles.specialtyItem}>
                <Heart size={20} />
                <span>Trauma & EMDR Therapy</span>
              </div>
              <div className={styles.specialtyItem}>
                <Users size={20} />
                <span>Mindfulness & Body-Based Approaches</span>
              </div>
            </div>

            <a
              href="#approach"
              className={styles.ctaSecondary}
              aria-label="Learn about my therapeutic approach"
            >
              Explore My Therapeutic Approach
              <span className={styles.arrow}>→</span>
            </a>
          </div>

          <div className={styles.statsSection}>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>10+</div>
              <div className={styles.statLabel}>Years of Experience</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>1000+</div>
              <div className={styles.statLabel}>Clients Supported</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>4</div>
              <div className={styles.statLabel}>Evidence-Based Methods</div>
              <div className={styles.methods}>
                <span>CBT</span>
                <span>EMDR</span>
                <span>Mindfulness</span>
                <span>Body-Based</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
