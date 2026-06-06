import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={`${styles.navbar} glass`}>
      <div className={`${styles.navContainer} container`}>
        <Link href="/" className={styles.logo}>
          H.A.
        </Link>
        <div className={styles.links}>
          <Link href="#about" className={styles.link}>About</Link>
          <Link href="#experience" className={styles.link}>Experience</Link>
          <Link href="#projects" className={styles.link}>Projects</Link>
          <Link href="#contact" className={styles.cta}>Let's Talk</Link>
        </div>
      </div>
    </nav>
  );
}
