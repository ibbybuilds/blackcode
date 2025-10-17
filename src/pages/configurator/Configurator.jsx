import Layout from "../../components/layout/Layout/Layout";
import { THEME } from "../../constants";
import styles from "./Configurator.module.css";

const Configurator = () => {
  return (
    <Layout footerTheme={THEME.WHITE}>
      <div>Configurator</div>
    </Layout>
  );
};

export default Configurator;
