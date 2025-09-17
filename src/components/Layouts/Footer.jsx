import { NavLink } from "react-router";

import "../../css/Footer.css";

import Image from "../Elements/Image/Index";

const Footer = () => {
  const github = "https://github.com/Iqbalenter";
  const instagram = "https://www.instagram.com/iiballow/";
  const linkedin =
    "https://www.linkedin.com/in/m-iqbal-nazwan-wijaya-2b76a2254/";
  const icon_circle =
    "https://raw.githubusercontent.com/Iqbalenter/assets/refs/heads/main/Ellipse%201.png";
  return (
    <div className="footer">
      <div className="row">
        <div className="col-12 col-md-4 mb-4 mb-md-0">
          <div className="footer-logo order-1">
            <NavLink className="footer-logos" to="/">
              IQBAL
            </NavLink>
            <br />
            <span style={{ margin: "0 4px 0 0" }}>
              <Image
                src={icon_circle}
                className="footer-logo-image"
                width={10}
              />
            </span>
            <NavLink className="footer-logos" to="/">
              WIJAYA
            </NavLink>
          </div>
          <div className="footer-text">
            <p>Quality is not an action, but a habit.</p>
          </div>
        </div>
        <div className="col-12 col-md-4 mb-4 mb-md-0 account">
          <ul className="text-white">
            <li>
              <a
                className="footer-link"
                href={github}
                target="_blank"
                rel="noopener noreferrer"
              >
                Github
              </a>
            </li>
            <li>
              <a
                className="footer-link"
                href="https://mail.google.com/mail/?view=cm&fs=1&to=adek.khanza13@gmail.com&su=Pertanyaan&body=Halo%20saya%20ingin%20tahu..."
                target="_blank"
                rel="noopener noreferrer"
              >
                Email
              </a>
            </li>
            <li>
              <a
                className="footer-link"
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                Linkedin
              </a>
            </li>
            <li>
              <a
                className="footer-link"
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>
        <div className="col-12 col-md-4 author">
          <p>
            Made by <span>M Iqbal Nazwan Wijaya</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
