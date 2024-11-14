import styles from "./LocationTitle.module.css";
import backgroundVideoTitle from "../../../../../../assets/background/wordsBackground/LocationTitleVideo.mp4";

const LocationTitle = () => {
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
        <clipPath id="text-overlay-location" className={styles.clip}>
          <text x="50%" y="40%" textAnchor="middle" dominantBaseline="middle">
            Global
          </text>
          <text
            x="50%"
            y="40%"
            textAnchor="middle"
            dominantBaseline="middle"
            className={styles.bottomWord}
          >
            Presence
          </text>
        </clipPath>
      </svg>
    </div>
  );
};

export default LocationTitle;
