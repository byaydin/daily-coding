import styles from './Header.module.css';
import { Check } from 'lucide-react';

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a href={import.meta.env.BASE_URL} className={styles.logo}>
          <span className={styles.logoIcon}>
            <Check size={20} strokeWidth={2} />
          </span>
          <span>TodoList</span>
        </a>

        <nav className={styles.navigation}>
          <a href={import.meta.env.BASE_URL} className={styles.navLink}>
            Home
          </a>
          <a href='https://github.com/byaydin' className={styles.navLink}>
            Author
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
