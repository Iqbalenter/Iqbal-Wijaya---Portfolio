import Header from "../components/Fragments/HomeContent/Header";
import Project from "../components/Fragments/HomeContent/Projects";
import TechStack from "../components/Fragments/HomeContent/TechStack";
import Footer from "../components/Layouts/Footer";
import Navbar from "../components/Layouts/Navbar";

import "../css/Home.css";

const Home = () => {
  return (
    <div className="home">
      <Navbar />
      <Header />
      <Project />
      <TechStack />
      <Footer />
    </div>
  );
};

export default Home;
