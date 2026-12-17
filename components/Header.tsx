import styles from './Header.module.css';
export default function Header() {
  return <header className={styles.header}><a className={styles.brand} href="#top" aria-label="Forma — на главную"><span className={styles.mark}>f.</span><span>FORMA</span></a><nav className={styles.nav} aria-label="Основная навигация"><a href="#method">Метод</a><a href="#benefits">Преимущества</a></nav><a className={styles.contact} href="#start">Начать заниматься <span aria-hidden="true">↗</span></a></header>;
}
