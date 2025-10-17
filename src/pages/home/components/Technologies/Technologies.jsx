import styles from "./Technologies.module.css";
import backgroundVideo from "../../../../assets/background/Technologies.mp4";
import Stack from "./components/TechStack/TechStack";

const Technologies = () => {
  return (
    <div className={styles.container}>
      <video className={styles.backgroundVideo} autoPlay loop muted playsInline>
        <source src={backgroundVideo} type="video/mp4" />
      </video>
      <div className={styles.overlay}>
        <div className={styles.content}>
          <div className={styles.top}>
            <span>Cutting Edge</span>
            <span>Technologies</span>
          </div>
          <div className={styles.bottom}>
            <Stack />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Technologies;
