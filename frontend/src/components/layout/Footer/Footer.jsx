import styles from "./Footer.module.css";
import {
  FaLinkedin,
  FaXTwitter,
  FaInstagram,
  FaFacebook,
  FaWhatsapp,
} from "react-icons/fa6";
import { THEME } from "../../../constants";

const Footer = ({ theme = THEME.DARK }) => {
  const footerLinks = {
    legal: [
      { title: "Privacy Policy", href: "/privacy" },
      { title: "Terms of Service", href: "/terms" },
      { title: "Data Protection", href: "/data-protection" },
      { title: "Swiss Regulations", href: "/regulations" },
    ],
    support: [
      { title: "Training Programs", href: "/training" },
      { title: "Consultation Services", href: "/consultation" },
    ],
    company: [
      { title: "About Us", href: "/about" },
      { title: "Contact", href: "/contact" },
    ],
  };

  const socialLinks = [
    { icon: <FaLinkedin />, href: "#", label: "LinkedIn" },
    { icon: <FaXTwitter />, href: "#", label: "Twitter" },
    { icon: <FaInstagram />, href: "#", label: "Instagram" },
    { icon: <FaFacebook />, href: "#", label: "Facebook" },
    { icon: <FaWhatsapp />, href: "#", label: "WhatsApp" },
  ];

  return (
    <footer className={`${styles.footer} ${styles[theme]}`}>
      <div className={styles.container}>
        <div className={styles.leftSection}>
          <span className={styles.logo}>b/ackcode_</span>
          <div className={styles.socialLinks}>
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                className={styles.socialIcon}
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
        <div className={styles.rightSection}>
          <div className={styles.linkSection}>
            <h3 className={styles.sectionTitle}>Legal</h3>
            {footerLinks.legal.map((link, index) => (
              <a key={index} href={link.href} className={styles.link}>
                {link.title}
              </a>
            ))}
          </div>
          <div className={styles.linkSection}>
            <h3 className={styles.sectionTitle}>Support</h3>
            {footerLinks.support.map((link, index) => (
              <a key={index} href={link.href} className={styles.link}>
                {link.title}
              </a>
            ))}
          </div>
          <div className={styles.linkSection}>
            <h3 className={styles.sectionTitle}>Company</h3>
            {footerLinks.company.map((link, index) => (
              <a key={index} href={link.href} className={styles.link}>
                {link.title}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
