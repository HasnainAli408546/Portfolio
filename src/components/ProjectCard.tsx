import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  demoLink?: string;
}

export default function ProjectCard({ title, description, tags, link, demoLink }: ProjectCardProps) {
  return (
    <div className={`${styles.card} glass`}>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <div className={styles.tags}>
          {tags.map(tag => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
      </div>
      <div className={styles.actions}>
        {demoLink && (
          <a href={demoLink} target="_blank" rel="noopener noreferrer" className={styles.demoBtn}>
            Live Demo
          </a>
        )}
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" className={styles.linkBtn}>
            GitHub
          </a>
        )}
      </div>
    </div>
  );
}
