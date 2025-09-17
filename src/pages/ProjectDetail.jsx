import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Layouts/Navbar";
import Footer from "../components/Layouts/Footer";
import Image from "../components/Elements/Image/Index";
import "../css/ProjectDetail.css";

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);

  // Data projects yang sama seperti di ProjectContent
  const projects = [
    {
      id: 1,
      image:
        "https://raw.githubusercontent.com/Iqbalenter/assets/refs/heads/main/Instagram%20post%20-%201.png",
      title: "Fat Track",
      description: "Track calorie with real-time AI Camera",
      alt: "Fat Track",
      fullDescription:
        "Fat Track is an innovative app that allows users to track food calories using AI technology and a real-time camera. The app can automatically recognize various types of food and provide accurate calorie estimates.",
      technologies: [
        "Kotlin",
        "TensorFlow",
        "Firebase",
        "Node.js",
        "Cloud Run",
      ],
      features: [
        "Automatic food detection using AI",
        "calorie calculation",
        "Daily nutrition tracking",
        "Comprehensive food database",
        "Progress tracking and analytics",
      ],
      duration: "1 Months",
      role: "Cloud Computing",
      githubUrl: "https://github.com/FatTrack",
    },
    {
      id: 2,
      image:
        "https://raw.githubusercontent.com/Iqbalenter/assets/refs/heads/main/Instagram%20post%20-%202.png",
      title: "Bakatku",
      description: "AI CV Skill Scanner",
      alt: "Bakatku",
      fullDescription:
        "Bakatku is an AI platform that can analyze CVs/resumes and provide in-depth insights into skills, experience, and career recommendations. It uses Gemini API to understand context and provide valuable feedback.",
      technologies: [
        "React.js",
        "Express JS",
        "Gemini API",
        "Firestore",
        "Firebase",
        "Vercel",
      ],
      features: [
        "AI-powered CV analysis",
        "Skill gap identification",
        "Career recommendations",
        "ATS compatibility checker",
        "Recomendation Course",
      ],
      duration: "2 Months",
      role: "Full Stack Developer",
      liveUrl: "https://bakatku.vercel.app/",
      githubUrl: "https://github.com/Iqbalenter/BakatkuAI",
    },
    {
      id: 3,
      image:
        "https://raw.githubusercontent.com/Iqbalenter/assets/refs/heads/main/Instagram%20post%20-%203.png",
      title: "WellGrit",
      description: "Build With Dev",
      alt: "WellGrit",
      fullDescription:
        "WellGrit is a collaboration platform for developers that allows teams to work together on development projects with powerful tools and streamlined workflows.",
      technologies: ["HTML", "CSS", "Javascript", "Bootstrap"],
      features: [
        "Code review",
        "Project management integration",
        "Performance monitoring",
        "Team communication hub",
      ],
      duration: "1 Months",
      role: "Frontend Developer",
      githubUrl: "https://github.com/Iqbalenter/wellGritWeb",
    },
    {
      id: 4,
      image:
        "https://raw.githubusercontent.com/Iqbalenter/assets/refs/heads/main/Instagram%20post%20-%204.png",
      title: "Rezeki Potret",
      description: "Portfolio Website",
      alt: "Rezeki Potret",
      fullDescription:
        "Rezeki Potret is a professional portfolio website for photographers that displays their best work with an interactive gallery and integrated booking system.",
      technologies: ["HTML", "CSS", "Javascript", "Bootstrap"],
      features: [
        "Interactive photo gallery",
        "Online booking system",
        "Client management dashboard",
        "SEO optimized",
        "Mobile responsive design",
      ],
      duration: "1 Month",
      role: "Frontend Developer & UI/UX Designer",
      liveUrl: "https://rezeki-potret.vercel.app/",
      githubUrl: "https://github.com/Iqbalenter/Rezeki-Potret/tree/main/public",
    },
  ];

  useEffect(() => {
    const foundProject = projects.find((p) => p.id === parseInt(id));
    if (foundProject) {
      setProject(foundProject);
    } else {
      // Redirect ke projects page jika project tidak ditemukan
      navigate("/projects");
    }
  }, [id, navigate]);

  if (!project) {
    return (
      <div>
        <Navbar />
        <div className="loading-container">
          <h2>Loading...</h2>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="project-detail-page">
      <Navbar />

      <div className="container-md project-detail-content">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="project-detail-wrapper">
          <div className="project-detail-image">
            <Image src={project.image} alt={project.alt} />
          </div>

          <div className="project-detail-info">
            <h1>{project.title}</h1>
            <p className="project-subtitle">{project.description}</p>

            <div className="project-section">
              <h3>Project Description</h3>
              <p>{project.fullDescription}</p>
            </div>

            {project.technologies && (
              <div className="project-section">
                <h3>Technology Used</h3>
                <div className="tech-tags">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.features && (
              <div className="project-section">
                <h3>Main Feature</h3>
                <ul className="features-list">
                  {project.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="project-meta">
              {project.duration && (
                <div className="meta-item">
                  <h4>Duration of Work</h4>
                  <p>{project.duration}</p>
                </div>
              )}

              {project.role && (
                <div className="meta-item">
                  <h4>Role In Projects</h4>
                  <p>{project.role}</p>
                </div>
              )}
            </div>

            <div className="project-links">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Go To Website
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-primary"
                >
                  Take A Look
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ProjectDetail;
