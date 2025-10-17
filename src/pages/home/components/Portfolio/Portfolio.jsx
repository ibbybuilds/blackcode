import PortfolioTitle from "./components/PortfolioTitle/PortfolioTitle";
import styles from "./Portfolio.module.css";

const Portfolio = () => {
  return (
    <div className={styles.container}>
      <div className={styles.left}>
        <PortfolioTitle />
      </div>
      <div className={styles.right}></div>
    </div>
  );
};

export default Portfolio;
