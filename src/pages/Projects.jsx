import ProjectContent from "../components/Fragments/ProjectContent/Index";
import Footer from "../components/Layouts/Footer";
import Navbar from "../components/Layouts/Navbar";

import "../css/Project.css";

const Projects = () => {
    return (
        <div>
            <Navbar/>
            <ProjectContent/>
            <Footer/>
        </div>
    )
};

export default Projects;