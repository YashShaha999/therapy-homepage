import React from "react";
import styles from "./Approach.module.css";
import {
  Brain,
  Heart,
  Shield,
  Target,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

function Approach() {
  const methods = [
    {
      icon: <Brain size={24} />,
      title: "Cognitive-Behavioral Therapy (CBT)",
      description:
        "Identifying and reshaping unhelpful thought patterns that contribute to anxiety and distress.",
    },
    {
      icon: <Heart size={24} />,
      title: "EMDR Therapy",
      description:
        "Evidence-based trauma processing that helps reduce the emotional charge of distressing memories.",
    },
    {
      icon: <Shield size={24} />,
      title: "Mindfulness & Body-Based",
      description:
        "Developing awareness of present-moment experience and tuning into bodily sensations.",
    },
    {
      icon: <Target size={24} />,
      title: "Somatic & Grounding",
      description:
        "Techniques to help you feel more regulated, safe, and connected to your body.",
    },
  ];

  return (
    <section className={styles.approach} id="approach">
      <div className={styles.container}>
        <div className={styles.headerSection}>
          <span className={styles.sectionLabel}>My Therapeutic Approach</span>
          <h2 className={styles.title}>
            Evidence‑Based,{" "}
            <span className={styles.highlight}>Compassionate Therapy</span> for
            Santa Monica Adults
          </h2>
          <p className={styles.intro}>
            A warm, collaborative, and grounded approach that prioritizes your
            safety and healing
          </p>
        </div>

        <div className={styles.content}>
          <p className={styles.text}>
            My approach is warm, collaborative, and grounded. Sessions are
            structured enough to feel supportive, while still leaving space for
            reflection, depth, and emotional clarity. I integrate{" "}
            <strong>
              CBT, EMDR, mindfulness‑based practices, and body‑oriented
              techniques
            </strong>{" "}
            to help you understand both the emotional and physiological sides of
            what you're experiencing.
          </p>

          <p className={styles.text}>
            Trauma work is a core part of my practice. Whether you're navigating
            a single‑incident trauma or long‑standing patterns rooted in
            childhood, relationships, or chronic stress, we move at a pace that
            prioritizes safety, stabilization, and nervous‑system regulation—so
            you can feel more grounded not just in sessions, but in your daily
            life.
          </p>

          {/* Key Principles */}
          <div className={styles.principles}>
            <div className={styles.principle}>
              <CheckCircle size={20} />
              <div>
                <h4>Safety-First Foundation</h4>
                <p>Creating a secure, non-judgmental space for healing</p>
              </div>
            </div>
            <div className={styles.principle}>
              <CheckCircle size={20} />
              <div>
                <h4>Client-Centered Pace</h4>
                <p>
                  Moving at a speed that feels right for your nervous system
                </p>
              </div>
            </div>
            <div className={styles.principle}>
              <CheckCircle size={20} />
              <div>
                <h4>Holistic Integration</h4>
                <p>Addressing mind, body, and emotional experience together</p>
              </div>
            </div>
          </div>

          {/* Methods Grid */}
          <div className={styles.methodsGrid}>
            {methods.map((method, index) => (
              <div className={styles.methodCard} key={index}>
                <div className={styles.methodIcon}>{method.icon}</div>
                <h3 className={styles.methodTitle}>{method.title}</h3>
                <p className={styles.methodDescription}>{method.description}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className={styles.ctaContainer}>
            <p className={styles.ctaText}>
              Ready to explore how this approach can support your healing
              journey?
            </p>
            <a
              href="#contact"
              className={styles.ctaButton}
              aria-label="Start your healing journey"
            >
              <span>Start Your Healing Journey</span>
              <ArrowRight size={20} className={styles.ctaIcon} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Approach;
