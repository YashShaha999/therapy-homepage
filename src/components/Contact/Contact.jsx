import React, { useState } from "react";
import styles from "./Contact.module.css";
import therapistPhoto from "../../assets/maya-reynolds.png";
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Shield,
  Send,
  CheckCircle,
} from "lucide-react";

function Contact() {
  const [isEmailCopied, setIsEmailCopied] = useState(false);
  const [showEmail, setShowEmail] = useState(false);

  const email = "consult@drmayareynolds.example.com";

  const handleEmailClick = () => {
    setShowEmail(true);
    setTimeout(() => {
      setShowEmail(false);
    }, 30000); // Hide email after 30 seconds for privacy
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setIsEmailCopied(true);
    setTimeout(() => setIsEmailCopied(false), 2000);
  };

  const contactInfo = [
    {
      icon: <MapPin size={20} />,
      title: "Office Location",
      details: "123rd Street 45 W, Santa Monica, CA 90401",
      subtext: "Private entrance with nearby parking",
    },
    {
      icon: <Phone size={20} />,
      title: "Service Area",
      details: "In‑person: Santa Monica | Telehealth: All of California",
      subtext: "HIPAA-compliant video sessions available",
    },
    {
      icon: <Shield size={20} />,
      title: "Specialties",
      details: "Anxiety • Trauma • Burnout • Perfectionism",
      subtext: "EMDR • CBT • Mindfulness • Body-Based Approaches",
    },
  ];

  return (
    <section className={styles.contact} id="contact">
      <div className={styles.container}>
        <div className={styles.headerSection}>
          <span className={styles.sectionLabel}>Get In Touch</span>
          <h2 className={styles.title}>
            Contact{" "}
            <span className={styles.highlight}>Dr. Maya Reynolds, PsyD</span>
          </h2>
          <p className={styles.intro}>
            Let's connect for a free 15-minute consultation to explore how
            therapy can support your healing journey
          </p>
        </div>

        <div className={styles.contactContent}>
          <div className={styles.contactInfo}>
            <div className={styles.contactCards}>
              {contactInfo.map((info, index) => (
                <div className={styles.contactCard} key={index}>
                  <div className={styles.cardIcon}>{info.icon}</div>
                  <div className={styles.cardContent}>
                    <h3 className={styles.cardTitle}>{info.title}</h3>
                    <p className={styles.cardDetails}>{info.details}</p>
                    <p className={styles.cardSubtext}>{info.subtext}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Consultation Info */}
            <div className={styles.consultation}>
              <div className={styles.consultationHeader}>
                <Calendar size={20} />
                <h3>Free 15-Minute Consultation</h3>
              </div>
              <div className={styles.consultationPoints}>
                <div className={styles.point}>
                  <CheckCircle size={16} />
                  <span>No obligation, no pressure</span>
                </div>
                <div className={styles.point}>
                  <CheckCircle size={16} />
                  <span>Discuss your goals and concerns</span>
                </div>
                <div className={styles.point}>
                  <CheckCircle size={16} />
                  <span>Learn about my approach</span>
                </div>
                <div className={styles.point}>
                  <CheckCircle size={16} />
                  <span>See if we're a good fit</span>
                </div>
              </div>
            </div>

            {/* Email Section */}
            <div className={styles.emailSection}>
              <div className={styles.emailHeader}>
                <Mail size={20} />
                <h3>Contact via Email</h3>
              </div>

              {!showEmail ? (
                <button
                  onClick={handleEmailClick}
                  className={styles.revealButton}
                >
                  Click to Reveal Email Address
                </button>
              ) : (
                <div className={styles.emailRevealed}>
                  <div className={styles.emailDisplay}>
                    <code className={styles.emailText}>{email}</code>
                    <button
                      onClick={copyEmail}
                      className={styles.copyButton}
                      aria-label="Copy email to clipboard"
                    >
                      {isEmailCopied ? "Copied!" : "Copy"}
                    </button>
                  </div>
                  <p className={styles.emailNote}>
                    I typically respond within 24-48 hours
                  </p>
                </div>
              )}
            </div>

            {/* CTA Button */}
            <a
              href="#"
              onClick={handleEmailClick}
              className={styles.ctaButton}
              aria-label="Email Dr. Maya Reynolds for a consultation"
            >
              <span>Start with a Free Consultation</span>
              <Send size={18} />
            </a>

            {/* Privacy Note */}
            <p className={styles.privacyNote}>
              Your information is kept confidential and secure. I follow HIPAA
              guidelines for all communications.
            </p>
          </div>

          {/* Therapist Photo */}
          <div className={styles.contactPhoto}>
            <div className={styles.photoFrame}>
              <img
                src={therapistPhoto}
                alt="Dr. Maya Reynolds, Licensed Clinical Psychologist in Santa Monica"
                className={styles.photo}
              />
              <div className={styles.photoBadge}>
                <Shield size={16} />
                <span>Licensed in California • PSY12345</span>
              </div>
            </div>
            <div className={styles.photoCaption}>
              <p>
                <strong>Dr. Maya Reynolds, PsyD</strong>
                <br />
                Licensed Clinical Psychologist
                <br />
                Santa Monica, California
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
