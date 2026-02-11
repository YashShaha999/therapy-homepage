import React from "react";
import styles from "./Services.module.css";
import { Brain, Heart, Shield, Users, Target, Sparkles } from "lucide-react";

function Services() {
  const services = [
    {
      icon: <Brain size={24} />,
      title: "Anxiety Therapy in Santa Monica",
      description:
        "Support for adults navigating chronic worry, overthinking, and high internal pressure. Using CBT, mindfulness, and body-based tools, we work toward helping you feel calmer and more regulated.",
      features: [
        "Cognitive-Behavioral Therapy (CBT)",
        "Mindfulness Practices",
        "Breathing Techniques",
        "Anxiety Management",
      ],
      color: "blue",
    },
    {
      icon: <Heart size={24} />,
      title: "Trauma Therapy & EMDR in Santa Monica",
      description:
        "A safe, paced approach to healing single-incident or complex trauma. EMDR and grounding techniques help you feel more stable, supported, and connected to your body.",
      features: [
        "EMDR Therapy",
        "Trauma Processing",
        "Grounding Techniques",
        "Somatic Approaches",
      ],
      color: "teal",
    },
    {
      icon: <Shield size={24} />,
      title: "Burnout & Perfectionism Counseling",
      description:
        "Therapy for professionals, creatives, and entrepreneurs who feel depleted or disconnected after years of pushing through stress. Together, we build more sustainable ways of living and working.",
      features: [
        "Work-Life Balance",
        "Stress Management",
        "Boundary Setting",
        "Self-Compassion",
      ],
      color: "purple",
    },
    {
      icon: <Users size={24} />,
      title: "Individual Therapy for Adults",
      description:
        "One-on-one therapy sessions tailored to your unique needs. Whether in-person in Santa Monica or via telehealth, create a consistent space for growth and self-discovery.",
      features: [
        "Personalized Approach",
        "Weekly Sessions",
        "Goal-Oriented",
        "Progress Tracking",
      ],
      color: "green",
    },
  ];

  return (
    <section className={styles.services} id="services">
      <div className={styles.container}>
        <div className={styles.headerSection}>
          <span className={styles.sectionLabel}>My Specialties</span>
          <h2 className={styles.title}>
            Therapy Services for{" "}
            <span className={styles.highlight}>Santa Monica Adults</span>
          </h2>
          <p className={styles.intro}>
            Evidence-based therapy tailored to your unique needs. Each service
            combines clinical expertise with compassionate care to help you find
            balance and healing.
          </p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <div
              className={`${styles.serviceCard} ${styles[service.color]}`}
              key={index}
            >
              <div className={styles.cardHeader}>
                <div className={styles.iconWrapper}>{service.icon}</div>
                <h3 className={styles.cardTitle}>{service.title}</h3>
              </div>

              <p className={styles.cardText}>{service.description}</p>

              <div className={styles.features}>
                {service.features.map((feature, idx) => (
                  <div className={styles.feature} key={idx}>
                    <Target size={16} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <a href="#contact" className={styles.learnMore}>
                Learn More
                <Sparkles size={16} />
              </a>
            </div>
          ))}
        </div>

        <div className={styles.ctaSection}>
          <p className={styles.ctaText}>
            Not sure which service is right for you? Let's connect for a free
            15-minute consultation to discuss your needs.
          </p>
          <a href="#contact" className={styles.ctaButton}>
            Book Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
}

export default Services;
