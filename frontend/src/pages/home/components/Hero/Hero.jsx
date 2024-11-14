import styles from "./Hero.module.css";
import backgroundVideo from "../../../../assets/background/Hero.mp4";

const Hero = () => {
  return (
    <div className={styles.container}>
      <video className={styles.backgroundVideo} autoPlay loop muted playsInline>
        <source src={backgroundVideo} type="video/mp4" />
      </video>
      <div className={styles.overlay}>
        <div className={styles.content}></div>
      </div>
    </div>
  );
};

export default Hero;
