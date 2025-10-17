import styles from "./About.module.css";
import backgroundVideo from "../../../../assets/background/About.mov";

const About = () => {
  return (
    <div className={styles.container}>
      <video className={styles.backgroundVideo} autoPlay loop muted playsInline>
        <source src={backgroundVideo} type="video/mp4" />
      </video>
      <div className={styles.overlay}>
        <div className={styles.content}>
          <div className={styles.left}>
            <h2>Swiss Boutique Software Agency</h2>
          </div>
          <div className={styles.right}>
            <p>
              We craft bespoke software that embodies your brand's essence. Our
              expert team blends cutting-edge tech with refined design, creating
              digital experiences that captivate your discerning clientele.
            </p>
            <p>
              Elevate your brand with blackcode's innovative solutions. We
              understand luxury, we trade in excellence, meticulous
              craftsmanship and intuitive interfaces.
            </p>
            <p>
              From Switzerland to the world, we're designing software for the
              most prestigious brands. Partner with us and step into a universe
              where luxury meets digital innovation, and your brand's potential
              is limitless.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
