import styles from "./Location.module.css";
import backgroundVideo from "../../../../assets/background/Location.mp4";
import LocationTitle from "./components/GlobalPresenceTitle/LocationTitle";

const Location = () => {
  return (
    <div className={styles.container}>
      <video className={styles.backgroundVideo} autoPlay loop muted playsInline>
        <source src={backgroundVideo} type="video/mp4" />
      </video>
      <div className={styles.overlay}>
        <div className={styles.content}>
          <LocationTitle />
        </div>
      </div>
    </div>
  );
};

export default Location;
