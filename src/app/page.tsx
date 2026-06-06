import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProjectCard from '@/components/ProjectCard';
import ExperienceCard from '@/components/ExperienceCard';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        {/* Hero Section */}
        <section id="hero" className={`${styles.hero} container animate-fade-in`}>
          <p className={styles.greeting}>Hi, my name is</p>
          <h1 className={styles.name}>Hasnain Ali.</h1>
          <h2 className={styles.headline}>I build AI-driven backend systems.</h2>
          <p className={styles.summary}>
            I'm a Software Engineering student at NUST specializing in scalable REST APIs, Retrieval-Augmented Generation (RAG) pipelines, and integrating LLMs into real-world production systems.
          </p>
          <div className={styles.ctaButtons}>
            <a href="#projects" className={styles.btnPrimary}>View Projects</a>
            <a href="#contact" className={styles.btnSecondary}>Get In Touch</a>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className={`${styles.section} container`}>
          <h2 className={styles.sectionTitle}>About Me</h2>
          <div className={styles.aboutContent}>
            <div>
              <p className={styles.bio}>
                I focus on writing clean, modular, and secure code while translating research concepts into deployable solutions. Currently, I am pursuing my Bachelor of Software Engineering at the National University of Sciences and Technology (NUST), graduating in 2026.
              </p>
              <h3 className={styles.skillsTitle}>Technical Expertise</h3>
              <ul className={styles.skillsList}>
                <li className={styles.skillItem}>Python</li>
                <li className={styles.skillItem}>C/C++</li>
                <li className={styles.skillItem}>Java</li>
                <li className={styles.skillItem}>JavaScript</li>
                <li className={styles.skillItem}>PyTorch</li>
                <li className={styles.skillItem}>TensorFlow</li>
                <li className={styles.skillItem}>FastAPI</li>
                <li className={styles.skillItem}>Node.js</li>
                <li className={styles.skillItem}>PostgreSQL</li>
                <li className={styles.skillItem}>Docker</li>
                <li className={styles.skillItem}>LangGraph</li>
                <li className={styles.skillItem}>RAG & LLMs</li>
              </ul>
            </div>
            <div>
              {/* Could add an image here later if needed */}
              <div className="glass" style={{ width: '100%', height: '300px', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="text-muted">Profile Image Placeholder</span>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className={`${styles.section} container`}>
          <h2 className={styles.sectionTitle}>Experience</h2>
          <div className={styles.experienceContainer}>
            <ExperienceCard 
              role="ML Research Intern"
              company="ONT Lab (NUST)"
              date="June - Sep, 2025"
              points={[
                "Developed machine learning models for Quality of Transmission (QoT) prediction in optical fiber networks using real-world OTDR and signal datasets.",
                "Improved model interpretability by applying SHAP-based feature importance, enabling identification of key physical parameters.",
                "Designed modular data pipelines using OOP principles, improving maintainability and scalability of research workflows.",
                "Conducted experiments on multiple ML models, comparing performance and robustness across varying network conditions."
              ]}
            />
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className={`${styles.section} container`}>
          <h2 className={styles.sectionTitle}>Featured Projects</h2>
          <div className={styles.projectsGrid}>
            <ProjectCard 
              title="Medical Billing Agent"
              description="A multi-agent AI copilot using LangGraph to automate medical data extraction and ICD/CPT coding. Enabled voice-driven claim generation using Faster-Whisper."
              tags={["LangGraph", "FastAPI", "Faster-Whisper", "Streamlit", "XGBoost"]}
              demoLink="https://medclaim-frontend.onrender.com/"
              link="https://github.com/HasnainAli408546"
            />
            <ProjectCard 
              title="Smart Consent Assistant"
              description="An LLM-based extraction pipeline for structuring medical consent forms into JSON. Applied schema validation and prompt constraints to improve accuracy."
              tags={["LLMs", "JSON Schema", "Prompt Engineering"]}
              demoLink="https://healthcare-consent-frontend-8hig6ltr9.vercel.app/"
              link="https://github.com/HasnainAli408546"
            />
            <ProjectCard 
              title="MicroSense (Emotion Recognition)"
              description="Designed a teacher-student knowledge distillation framework for micro-expression recognition. Deployed on GCP for real-time inference."
              tags={["Transformers", "MobileViT", "Docker", "GCP"]}
              link="https://github.com/HasnainAli408546"
            />
            <ProjectCard 
              title="NUST Banking Assistant"
              description="Retrieval-Augmented Generation system for semantic QA over 400+ structured banking documents. Implemented FAISS-based vector search."
              tags={["RAG", "FAISS", "LLM", "Vector DB"]}
              link="https://github.com/HasnainAli408546"
            />
            <ProjectCard 
              title="Encrypted Decision Tree Inference"
              description="Privacy-preserving ML system using Fully Homomorphic Encryption (FHE) with client-server architecture for secure inference."
              tags={["Machine Learning", "FHE", "Security"]}
              link="https://github.com/HasnainAli408546"
            />
            <ProjectCard 
              title="Clinic Appointment System"
              description="Full-stack system with JWT authentication, role-based access control, and REST APIs for booking and scheduling conflict resolution."
              tags={["Full-stack", "JWT", "REST APIs", "SQL"]}
              link="https://github.com/HasnainAli408546"
            />
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className={`${styles.section} container`}>
          <div className={styles.contactSection}>
            <h2 className={styles.sectionTitle} style={{ justifyContent: 'center' }}>Get In Touch</h2>
            <p className={styles.contactText}>
              I'm currently looking for new opportunities. Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
            </p>
            <a href="https://wa.me/923051508177" target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>Say Hello</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
