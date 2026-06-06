import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContent}`}>
        <div className={styles.info}>
          <h3 className={styles.brand}>Hasnain Ali</h3>
          <p className="text-muted">Software Engineer specializing in AI-driven backend systems.</p>
        </div>
        <div className={styles.links}>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=haali.bese22seecs@seecs.edu.pk" target="_blank" rel="noopener noreferrer" className={styles.link}>Email</a>
          <a href="https://linkedin.com/in/hasnainali365" target="_blank" rel="noopener noreferrer" className={styles.link}>LinkedIn</a>
          <a href="https://github.com/HasnainAli408546" target="_blank" rel="noopener noreferrer" className={styles.link}>GitHub</a>
        </div>
      </div>
      <div className={styles.bottom}>
        <p className="text-muted">© {currentYear} Hasnain Ali. All rights reserved.</p>
      </div>
    </footer>
  );
}
