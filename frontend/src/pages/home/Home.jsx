import Layout from "../../components/layout/Layout/Layout";
import About from "./components/About/About";
import ConfiguratorCallout from "./components/ConfiguratorCallout/ConfiguratorCallout";
import Contact from "./components/Contact/Contact";
import GlobalPresence from "./components/GlobalPresence/GlobalPresence";
import Hero from "./components/Hero/Hero";
import Portfolio from "./components/Portfolio/Portfolio";
import Technologies from "./components/Technologies/Technologies";
import styles from "./Home.module.css";

const Home = () => {
  return (
    <Layout>
      <Hero />
      <About />
      <GlobalPresence />
      <Portfolio />
      <ConfiguratorCallout />
      <Technologies />
      <Contact />
    </Layout>
  );
};

export default Home;
