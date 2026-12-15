import { workExperiences } from "../data/workExperiences";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Layouts/Navbar";
import Footer from "../components/Layouts/Footer";
import Image from "../components/Elements/Image/Index";
import "../css/ProjectDetail.css";

const WorkDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [experience, setExperience] = useState(null);

    // Data experience yang sama seperti di WorkContent
    const experiences = [
        ...workExperiences,
        {
            id: 1,
            image: "https://raw.githubusercontent.com/Iqbalenter/assets/refs/heads/main/Instagram%20post%20-%205.png",
            title: "Bangkit Academy",
            description: "Cloud Computing Cohort",
            alt: "Bangkit Academy",
            fullDescription: "Bangkit Academy is a developer training program organized by Google, Tokopedia, Gojek, and Traveloka. As a participant in the Cloud Computing Cohort, I studied cloud computing technology in depth with a focus on Google Cloud Platform.",
            technologies: ["Google Cloud Platform", "Docker", "Compute Engine", "Firebase", "Cloud Functions", "Cloud Run"],
            features: [
                "Machine Learning deployment di cloud",
                "Firebase Integration",
                "Backend Service Deployment in Compute Engine",
                "Cloud-native application development",
                "Serverless computing"
            ],
            duration: "6 Months",
            role: "Cloud Computing Cohort",
            githubUrl: "https://github.com/FatTrack"
        },
        {
            id: 2,
            image: "https://raw.githubusercontent.com/Iqbalenter/assets/refs/heads/main/Instagram%20post%20-%203.png",
            title: "WellGrit",
            description: "Build With Dev",
            alt: "WellGrit",
            fullDescription: "WellGrit is a collaboration platform for developers where I contribute as a Software Engineer. Here, I am involved in developing tools and platforms that help development teams work more efficiently and collaboratively.",
            technologies: ["HTML", "CSS", "Javascript", "Bootstrap"],
            features: [
                "Code review",
                "Project management integration",
                "Performance monitoring",
                "Team communication hub",
            ],
            duration: "1 Year 2 Month",
            role: "Frontend Developer",
            githubUrl: "https://github.com/wellgrit/platform"
        },
    ];

    useEffect(() => {
        const foundExperience = experiences.find(e => e.id === parseInt(id));
        if (foundExperience) {
            setExperience(foundExperience);
        } else {
            // Redirect ke work page jika experience tidak ditemukan
            navigate('/work');
        }
    }, [id, navigate]);

    if (!experience) {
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
                    ← Kembali
                </button>

                <div className="project-detail-wrapper">
                    <div className="project-detail-image">
                        <Image src={experience.image} alt={experience.alt} />
                    </div>
                    
                    <div className="project-detail-info">
                        <h1>{experience.title}</h1>
                        <p className="project-subtitle">{experience.description}</p>
                        
                        <div className="project-section">
                            <h3>Deskripsi Pengalaman</h3>
                            <p>{experience.fullDescription}</p>
                        </div>
                        
                        {experience.technologies && (
                            <div className="project-section">
                                <h3>Teknologi</h3>
                                <div className="tech-tags">
                                    {experience.technologies.map((tech, index) => (
                                        <span key={index} className="tech-tag">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                        
                        {experience.features && (
                            <div className="project-section">
                                <h3>Kontribusi</h3>
                                <ul className="features-list">
                                    {experience.features.map((feature, index) => (
                                        <li key={index}>{feature}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        
                        <div className="project-meta">
                            {experience.location && <div className="meta-item"><h4>Lokasi</h4><p>{experience.location}</p></div>}
                            {experience.employmentType && <div className="meta-item"><h4>Jenis pekerjaan</h4><p>{experience.employmentType}</p></div>}
                            {experience.duration && (
                                <div className="meta-item">
                                    <h4>Periode</h4>
                                    <p>{experience.duration}</p>
                                </div>
                            )}
                            
                            {experience.role && (
                                <div className="meta-item">
                                    <h4>Posisi</h4>
                                    <p>{experience.role}</p>
                                </div>
                            )}
                        </div>
                        
                        <div className="project-links">
                            {experience.liveUrl && (
                                <a 
                                    href={experience.liveUrl} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="btn btn-primary"
                                >
                                    Go To Website
                                </a>
                            )}
                            {experience.githubUrl && (
                                <a 
                                    href={experience.githubUrl} 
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

export default WorkDetail;

