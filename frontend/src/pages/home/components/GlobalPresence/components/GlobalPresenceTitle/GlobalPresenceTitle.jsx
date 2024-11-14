import styles from "./GlobalPresenceTitle.module.css";
import backgroundVideoTitle from "../../../../../../assets/background/wordsBackground/GlobalLetters.mp4";

const GlobalPresenceTitle = () => {
  return (
    <div className={styles.wrapper}>
      <div className={`${styles.videoContainer} ${styles["clipped-video"]}`}>
        <video
          src={backgroundVideoTitle}
          autoPlay
          muted
          loop
          playsInline
        ></video>
      </div>
      <svg className={styles.svg}>
        <clipPath id="text-overlay" className={styles.clip}>
          <text x="50%" y="40%" textAnchor="middle" dominantBaseline="middle">
            GLOBAL
          </text>
          <text
            x="50%"
            y="40%"
            textAnchor="middle"
            dominantBaseline="middle"
            className={styles.bottomWord}
          >
            PRESENCE
          </text>
        </clipPath>
      </svg>
    </div>
  );
};

export default GlobalPresenceTitle;
