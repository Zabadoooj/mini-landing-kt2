import styles from './Features.module.css';
const items = [
  { n: '01', title: 'В своём ритме', text: 'Начинай с малого и выбирай темп, который подходит именно тебе.', icon: '↗', tone: 'lime' },
  { n: '02', title: 'Всего 15 минут', text: 'Небольшие занятия легко помещаются даже в самый плотный день.', icon: '◷', tone: 'coral' },
  { n: '03', title: 'Без лишнего шума', text: 'Понятные планы и поддержка помогают сосредоточиться на себе.', icon: '✳', tone: 'plain' },
];
export default function Features() {
  return <section className={styles.section} id="benefits"><div className={styles.heading} id="method"><div><span className={styles.kicker}>ПРОСТО НАЧАТЬ</span><h2>Хорошее самочувствие<br /><em>ближе, чем кажется.</em></h2></div><p>Движение — это не про идеальный план. Это про маленький шаг, который ты делаешь для себя.</p></div><div className={styles.grid}>{items.map((item) => <article className={`${styles.card} ${styles[item.tone]}`} key={item.n}><div className={styles.cardTop}><span>{item.n} / 03</span><span className={styles.icon}>{item.icon}</span></div><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div><div className={styles.callout} id="start"><div><span>ТВОЙ ПЕРВЫЙ ШАГ</span><h3>Готов(а) почувствовать разницу?</h3></div><a href="mailto:hello@forma.example">Попробовать бесплатно <span>↗</span></a></div></section>;
}
