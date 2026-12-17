import styles from './Footer.module.css';
export default function Footer() {
  return <footer className={styles.footer}><a className={styles.brand} href="#top"><span>f.</span> FORMA</a><p>Двигайся так, как нравится тебе.</p><div className={styles.links}><a href="#method">Метод</a><a href="#benefits">Преимущества</a><a href="mailto:hello@forma.example">Контакт</a></div><small>© 2026 FORMA STUDIO</small></footer>;
}
