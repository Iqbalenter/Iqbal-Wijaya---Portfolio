import { useState } from "react";
import Image from "../../Elements/Image/Index";
import { useNavigate } from "react-router-dom";

const ProjectContent = () => {
    const navigate = useNavigate();

    const projects = [
        {
        id: 1,
        image: "https://raw.githubusercontent.com/Iqbalenter/assets/refs/heads/main/Instagram%20post%20-%201.png",
        title: "Fat Track",
        description: "Track calorie with real-time AI Camera",
        alt: "Fat Track",
        fullDescription: "Fat Track is an innovative app that allows users to track food calories using AI technology and a real-time camera. The app can automatically recognize various types of food and provide accurate calorie estimates.",
        technologies: ["React Native", "TensorFlow", "Computer Vision", "Firebase", "Node.js"],
        features: [
            "Automatic food detection using AI",
            "Real-time calorie calculation",
            "Daily nutrition tracking",
            "Comprehensive food database",
            "Progress tracking and analytics"
        ],
        duration: "6 Months",
        role: "Cloud Computing",
        liveUrl: "https://fattrack-demo.com",
        githubUrl: "https://github.com/yourusername/fattrack"
        },
        {
        id: 2,
        image: "https://raw.githubusercontent.com/Iqbalenter/assets/refs/heads/main/Instagram%20post%20-%202.png",
        title: "Bakatku",
        description: "AI CV Skill Scanner",
        alt: "Bakatku",
        fullDescription: "Bakatku is an AI platform that can analyze CVs/resumes and provide in-depth insights into skills, experience, and career recommendations. It uses Gemini API to understand context and provide valuable feedback.",
        technologies: ["React.js", "Python", "Natural Language Processing", "OpenAI API", "PostgreSQL"],
        features: [
            "AI-powered CV analysis",
            "Skill gap identification",
            "Career recommendations",
            "ATS compatibility checker",
            "Interview preparation tips"
        ],
        duration: "4 Months",
        role: "Full Stack Developer",
        liveUrl: "https://bakatku-ai.com",
        githubUrl: "https://github.com/yourusername/bakatku"
        },
        {
        id: 3,
        image: "https://raw.githubusercontent.com/Iqbalenter/assets/refs/heads/main/Instagram%20post%20-%203.png",
        title: "WellGrit",
        description: "Build With Dev",
        alt: "WellGrit",
        fullDescription: "WellGrit is a collaboration platform for developers that allows teams to work together on development projects with powerful tools and streamlined workflows.",
        technologies: ["HTML", "CSS", "Javascript", "Bootstrap"],
        features: [
            "Real-time code collaboration",
            "Project management tools",
            "Automated deployment pipeline",
            "Code review system",
            "Team communication hub"
        ],
        duration: "2 Months",
        role: "Frontend Developer",
        liveUrl: "https://wellgrit.dev",
        githubUrl: "https://github.com/yourusername/wellgrit"
        },
        {
        id: 4,
        image: "https://raw.githubusercontent.com/Iqbalenter/assets/refs/heads/main/Instagram%20post%20-%204.png",
        title: "Rezeki Potret",
        description: "Portfolio Website",
        alt: "Rezeki Potret",
        fullDescription: "Rezeki Potret is a professional portfolio website for photographers that displays their best work with an interactive gallery and integrated booking system.",
        technologies: ["HTML", "CSS", "Javascript", "Bootstrap"],
        features: [
            "Interactive photo gallery",
            "Online booking system",
            "Client management dashboard",
            "SEO optimized",
            "Mobile responsive design"
        ],
        duration: "1 Month",
        role: "Frontend Developer & UI/UX Designer",
        liveUrl: "https://rezekipotret.com",
        githubUrl: "https://github.com/yourusername/rezeki-potret"
        },
    ]

    const handleCardClick = (project) => {
        navigate(`/projects/${project.id}`);
    };
    return (
        <div className="container-md project-content">

            <h2>Projects</h2>
            <h4>Strategies that empower teams and drive impact.</h4>

            <div className="row">
                {projects.map((item, index) => (
                    <div className="col-md-6" key={index}>
                        <div 
                            className="cards project-card-clickable" 
                            onClick={() => handleCardClick(item)}
                            style={{ cursor: 'pointer' }}
                        >
                            <Image src={item.image} alt={item.alt} />
                            <div className="cards-body">
                                <h5>{item.title}</h5>
                                <p>{item.description}</p>
                                <span className="click-hint">Click For detail</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
};

export default ProjectContent;