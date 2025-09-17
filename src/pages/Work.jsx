import WorkContent from "../components/Fragments/WorkContent/Index";
import Footer from "../components/Layouts/Footer";
import Navbar from "../components/Layouts/Navbar";

import "../css/Work.css";

const Work = () => {
    return (
        <div>
            <Navbar/>
            <WorkContent/>
            <Footer/>
        </div>
    )
};

export default Work;