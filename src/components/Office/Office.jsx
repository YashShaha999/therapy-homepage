import React from "react";
import styles from "./Office.module.css";
import { MapPin, Sun, Wifi, Shield, Users } from "lucide-react";
import office1 from "../../assets/office1.png";
import office2 from "../../assets/office2.jpeg";

function Office() {
  const features = [
    {
      icon: <MapPin size={20} />,
      title: "Convenient Santa Monica Location",
      description: "Easy access with nearby parking and public transportation",
    },
    {
      icon: <Sun size={20} />,
      title: "Natural Light & Calming Space",
      description: "Designed to feel peaceful, safe, and welcoming",
    },
    {
      icon: <Wifi size={20} />,
      title: "Secure Telehealth Option",
      description: "HIPAA-compliant video sessions for California residents",
    },
    {
      icon: <Shield size={20} />,
      title: "Complete Privacy & Confidentiality",
      description: "Private entrance and sound-proofed rooms",
    },
  ];

  return (
    <section className={styles.office} id="office">
      <div className={styles.container}>
        <div className={styles.headerSection}>
          <span className={styles.sectionLabel}>Visit My Office</span>
          <h2 className={styles.title}>
            My{" "}
            <span className={styles.highlight}>
              Santa Monica Therapy Office
            </span>
          </h2>
          <p className={styles.intro}>
            A calming, private space designed for comfort, healing, and
            meaningful connection
          </p>
        </div>

        <div className={styles.content}>
          <div className={styles.textContent}>
            <p className={styles.text}>
              Located at{" "}
              <strong>123rd Street 45 W, Santa Monica, CA 90401</strong>. My
              office is a quiet, private space designed to feel calm and
              grounding, with natural light, warm tones, and a comfortable,
              uncluttered environment. Many clients share that simply stepping
              into the space helps them feel more at ease.
            </p>

            <p className={styles.text}>
              I offer both in‑person therapy in Santa Monica and secure
              telehealth sessions for adults located anywhere in California.
            </p>

            {/* Office Features */}
            <div className={styles.features}>
              {features.map((feature, index) => (
                <div className={styles.feature} key={index}>
                  <div className={styles.featureIcon}>{feature.icon}</div>
                  <div>
                    <h3 className={styles.featureTitle}>{feature.title}</h3>
                    <p className={styles.featureDescription}>
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Location Details */}
            <div className={styles.locationDetails}>
              <div className={styles.detailCard}>
                <div className={styles.detailIcon}>
                  <Users size={24} />
                </div>
                <h4>Session Options</h4>
                <p>
                  In-person: Santa Monica office
                  <br />
                  Telehealth: All of California
                </p>
              </div>
              <div className={styles.detailCard}>
                <div className={styles.detailIcon}>
                  <Shield size={24} />
                </div>
                <h4>Safety & Privacy</h4>
                <p>
                  Private entrance • Sound-proofed • HIPAA compliant • Discreet
                  location
                </p>
              </div>
            </div>
          </div>

          {/* Office Images */}
          <div className={styles.officeImages}>
            <div className={styles.imageWrapper}>
              <img
                src={office1}
                alt="Calming therapy office in Santa Monica with comfortable seating"
                className={styles.image}
              />
              <div className={styles.imageCaption}>
                Main therapy room with natural light
              </div>
            </div>
            <div className={styles.imageWrapper}>
              <img
                src={office2}
                alt="Peaceful therapy room in Santa Monica with warm lighting"
                className={styles.image}
              />
              <div className={styles.imageCaption}>
                Comfortable seating area for sessions
              </div>
            </div>
          </div>
        </div>

        {/* Directions CTA */}
        <div className={styles.directions}>
          <p className={styles.directionsText}>
            Need directions or have questions about visiting? I'm happy to help.
          </p>
          <a
            href="#contact"
            className={styles.directionsButton}
            aria-label="Get directions to the office"
          >
            Get Directions & Parking Info
          </a>
        </div>
      </div>
    </section>
  );
}

export default Office;
