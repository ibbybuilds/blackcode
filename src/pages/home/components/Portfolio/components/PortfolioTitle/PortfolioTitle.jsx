import styles from "./PortfolioTitle.module.css";
import backgroundVideoTitle from "../../../../../../assets/background/wordsBackground/PortfolioTitleVideo.mp4";

const PortfolioTitle = () => {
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
        <clipPath id="text-overlay-portfolio" className={styles.clip}>
          <text x="50%" y="20%" textAnchor="middle" dominantBaseline="middle">
            Premium
          </text>
          <text
            x="50%"
            y="20%"
            textAnchor="middle"
            dominantBaseline="middle"
            className={styles.bottomWord}
          >
            Clients
          </text>
        </clipPath>
      </svg>
    </div>
  );
};

export default PortfolioTitle;
