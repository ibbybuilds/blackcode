import Footer from "../Footer/Footer";
import styles from "./Layout.module.css";

const Layout = ({ children, footerTheme = "dark" }) => {
  return (
    <div className={styles.container}>
      <main className={styles.main}>{children}</main>
      <Footer theme={footerTheme} />
    </div>
  );
};

export default Layout;
