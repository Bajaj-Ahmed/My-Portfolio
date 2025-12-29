import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Projicts from "../components/Projicts";
import Skills from "../components/Skills";
import Work from "../components/Work";

const Home = () => {
  return (
    <div>
      <Hero />
      <About />
      <Skills />
      <Projicts />
      <Work />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;
