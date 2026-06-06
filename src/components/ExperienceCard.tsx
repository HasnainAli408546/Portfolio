import styles from './ExperienceCard.module.css';

interface ExperienceCardProps {
  role: string;
  company: string;
  date: string;
  points: string[];
}

export default function ExperienceCard({ role, company, date, points }: ExperienceCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.role}>{role}</h3>
          <p className={styles.company}>{company}</p>
        </div>
        <span className={styles.date}>{date}</span>
      </div>
      <ul className={styles.points}>
        {points.map((point, index) => (
          <li key={index} className={styles.point}>{point}</li>
        ))}
      </ul>
    </div>
  );
}
