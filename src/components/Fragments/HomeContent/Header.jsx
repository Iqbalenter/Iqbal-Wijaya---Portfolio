// src/components/Header.jsx

import React, { useRef } from "react";
import Image from "../../Elements/Image/Index";

// Import GSAP dan plugins
import gsap from "gsap";
import { TextPlugin } from "gsap/TextPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(TextPlugin);

const Header = () => {
  const linkedin =
    "https://www.linkedin.com/in/m-iqbal-nazwan-wijaya-2b76a2254/";
  const arrow =
    "https://raw.githubusercontent.com/Iqbalenter/assets/refs/heads/main/Vector.png";

  const roleRef = useRef(null);
  const headerRef = useRef(null);
  const cursorRef = useRef(null);

  useGSAP(
    () => {
      // Timeline untuk teks
      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 3,
      });

      tl.to(roleRef.current, {
        duration: 2.5,
        text: "Full Stack Developer.",
        ease: "none",
      });

      tl.to(roleRef.current, {
        duration: 1.5,
        text: "",
        ease: "none",
        delay: 2,
      });

      // Animasi cursor berkedip (infinite)
      gsap.to(cursorRef.current, {
        opacity: 0,
        duration: 0.6,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
      });
    },
    { scope: headerRef }
  );

  return (
    <div className="header" ref={headerRef}>
      <div className="header-title">
        <h1 className="header-title-name">M Iqbal Nazwan Wijaya.</h1>

        <h1 className="header-title-role">
          <span ref={roleRef}>&nbsp;</span>
          <span ref={cursorRef}>|</span>
        </h1>

        <p className="header-title-city">Medan, Indonesia.</p>
      </div>

      <div className="row header-description">
        <div className="col-lg-5 col-md-12">
          <p className="header-description-title">
            Who I Am ? Start Here
            <span>
              <Image src={arrow} width={25} />
            </span>
          </p>
        </div>
        <div className="col-lg-7 col-md-12">
          <div className="header-descriptions">
            <p>
              Hi, I’m Iqbal Wijaya, a Fullstack Developer with hands-on
              experience in web development and cloud deployment.{" "}
            </p>
            <p>
              I specialize in building robust APIs, implementing scalable
              solutions on cloud platforms like Google Cloud, and integrating
              backend systems to create dynamic web applications. I’m passionate
              about problem-solving and delivering efficient, reliable solutions
              that meet the unique needs of clients.{" "}
            </p>
            <p>
              As I continue to grow in my career, I’m excited to contribute to
              innovative technology solutions and develop impactful web
              applications that drive success.
            </p>
          </div>

          <div className="header-image">
            <a href={linkedin} target="_blank">
              Let's Talk!
              <span>
                <Image src={arrow} width={25} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
