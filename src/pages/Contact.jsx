import ContactContent from "../components/Fragments/ContactContent/Index";
import Footer from "../components/Layouts/Footer";
import Navbar from "../components/Layouts/Navbar";

import '../css/Contact.css';

const Contact = () => {
    return (
        <div>
            <Navbar/>
            <ContactContent/>
            <Footer/>
        </div>
    )
}

export default Contact;