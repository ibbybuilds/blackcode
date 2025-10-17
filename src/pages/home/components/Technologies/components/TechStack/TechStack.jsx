import styles from "./TechStack.module.css";
import {
  SiThreedotjs,
  SiTensorflow,
  SiUnrealengine,
  SiPlaycanvas,
  SiUnity,
} from "react-icons/si";

const Stack = () => {
  return (
    <div className={styles.container}>
      <div className={styles.stackWrapper}>
        <div className={styles.stackItem}>
          <SiThreedotjs className={styles.icon} />
          <span className={styles.text}>three.js</span>
        </div>

        <div className={styles.stackItem}>
          <SiTensorflow className={styles.icon} />
          <span className={styles.text}>TensorFlow</span>
        </div>

        <div className={styles.stackItem}>
          <SiUnrealengine className={styles.icon} />
          <span className={styles.text}>Unreal Engine 5</span>
        </div>

        <div className={styles.stackItem}>
          <SiPlaycanvas className={styles.icon} />
          <span className={styles.text}>PlayCanvas</span>
        </div>

        <div className={styles.stackItem}>
          <SiUnity className={styles.icon} />
          <span className={styles.text}>Unity</span>
        </div>
      </div>
    </div>
  );
};

export default Stack;
