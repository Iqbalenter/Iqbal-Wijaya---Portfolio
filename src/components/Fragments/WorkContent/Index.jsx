import { workExperiences } from "../../../data/workExperiences";
import Image from "../../Elements/Image/Index";
import { useNavigate } from "react-router-dom";

const WorkContent = () => {
    const navigate = useNavigate();

    const experience = [
        ...workExperiences,
        {
            id: 1,
            image: "https://raw.githubusercontent.com/Iqbalenter/assets/refs/heads/main/Instagram%20post%20-%205.png",
            title: "Bangkit Academy",
            description: "Cloud Computing Cohort",
            alt: "Bangkit Academy",
            fullDescription: "Bangkit Academy adalah program pelatihan developer yang diadakan oleh Google, Tokopedia, Gojek, dan Traveloka. Sebagai peserta Cloud Computing Cohort, saya mempelajari teknologi cloud computing secara mendalam dengan fokus pada Google Cloud Platform.",
            technologies: ["Google Cloud Platform", "Docker", "Kubernetes", "Terraform", "Cloud Functions", "BigQuery"],
            features: [
                "Machine Learning development di cloud",
                "Microservices architecture",
                "Cloud-native application development",
                "DevOps practices dan CI/CD",
                "Data analytics dengan BigQuery",
                "Serverless computing"
            ],
            duration: "6 bulan",
            role: "Cloud Computing Cohort Participant",
            liveUrl: "https://bangkit.academy",
            githubUrl: "https://github.com/yourusername/bangkit-projects"
        },
        {
            id: 2,
            image: "https://raw.githubusercontent.com/Iqbalenter/assets/refs/heads/main/Instagram%20post%20-%203.png",
            title: "WellGrit",
            description: "Build With Dev",
            alt: "WellGrit",
            fullDescription: "WellGrit adalah platform kolaborasi untuk developer tempat saya berkontribusi sebagai Software Engineer. Di sini saya terlibat dalam pengembangan tools dan platform yang membantu tim development bekerja lebih efisien dan kolaboratif.",
            technologies: ["Vue.js", "TypeScript", "Node.js", "PostgreSQL", "Docker", "AWS"],
            features: [
                "Real-time collaboration tools",
                "Code review automation",
                "Project management integration",
                "Performance monitoring",
                "Team communication hub",
                "Deployment pipeline automation"
            ],
            duration: "1 tahun 2 bulan",
            role: "Software Engineer",
            liveUrl: "https://wellgrit.dev",
            githubUrl: "https://github.com/wellgrit/platform"
        },
    ]

    const handleCardClick = (experience) => {
        navigate(`/work/${experience.id}`);
    };
    return (
        <div className="container-md work-content">
            
            <h2>Work</h2>
            <h4>Strategies that enpower teams and drive impact.</h4>

            <div className="row">
                {experience.map((item, index) => (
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
                                <span className="click-hint">Lihat detail</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
};

export default WorkContent;
