import GlobalPresenceTitle from "./components/GlobalPresenceTitle/GlobalPresenceTitle";
import styles from "./GlobalPresence.module.css";
import backgroundVideo from "../../../../assets/background/GlobalPresence.mp4";

const GlobalPresence = () => {
  return (
    <div className={styles.container}>
      <video className={styles.backgroundVideo} autoPlay loop muted playsInline>
        <source src={backgroundVideo} type="video/mp4" />
      </video>
      <div className={styles.overlay}>
        <div className={styles.content}>
          <GlobalPresenceTitle />
        </div>
      </div>
    </div>
  );
};

export default GlobalPresence;
