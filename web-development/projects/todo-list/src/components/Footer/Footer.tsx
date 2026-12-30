import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.copyright}>
          One task at a time
        </p>

        <p className={styles.credit}>Stay organized. Get things done.</p>
      </div>
    </footer>
  );
}

export default Footer;
