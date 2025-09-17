import React from "react";
import Image from "../../Elements/Image/Index";

const TechStack = () => {
  const technologies = [
    // Frontend
    {
      name: "React.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      color: "#61DAFB",
    },
    {
      name: "TypeScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      color: "#3178C6",
    },
    {
      name: "JavaScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      color: "#F7DF1E",
    },

    // Backend
    {
      name: "Node.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      color: "#339933",
    },
    {
      name: "Express.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
      color: "#000000",
    },
    {
      name: "Firebase",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
      color: "#FFCA28",
    },
    {
      name: "MongoDB",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      color: "#47A248",
    },

    // Tools & DevOps
    {
      name: "Google Cloud",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg",
      color: "#4285F4",
    },
    {
      name: "Docker",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      color: "#2496ED",
    },
    {
      name: "Git",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      color: "#F05032",
    },
    {
      name: "Figma",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
      color: "#F24E1E",
    },
  ];

  return (
    <div className="tech-stack">
      <div className="tech-stack-header">
        <h1>Tech Stack</h1>
        <p>Technologies I use to build amazing solutions</p>
      </div>

      <div className="tech-stack-container">
        {technologies.map((tech, index) => (
          <div key={index} className="tech-item">
            <div className="tech-icon-wrapper">
              <Image
                src={tech.icon}
                alt={tech.name}
                width={32}
                className="tech-icon-img"
              />
            </div>
            <span className="tech-name">{tech.name}</span>
          </div>
        ))}
      </div>

      <div className="tech-stack-summary">
        <p>
          With expertise in modern web technologies, cloud platforms, and
          development tools, I deliver scalable and innovative solutions that
          drive business success.
        </p>
      </div>
    </div>
  );
};

export default TechStack;
