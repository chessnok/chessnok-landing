import { useEffect, useState } from 'react';
import './App.css';

const FEATURES = [
  {
    icon: '♞',
    title: 'Стратегия',
    text: 'Просчитываю код на много ходов вперёд. Архитектура как партия — каждая фигура на своём месте.',
  },
  {
    icon: '♜',
    title: 'Надёжность',
    text: 'Тесты, типизация, ревью. Прод держится как ладья на вертикали.',
  },
  {
    icon: '♝',
    title: 'Скорость',
    text: 'Слон по диагонали — я по фичам. От идеи до релиза без лишних ходов.',
  },
  {
    icon: '♛',
    title: 'Полный стек',
    text: 'Frontend, backend, AI, DevOps — закрываю задачу целиком, как ферзь поле.',
  },
];

const STACK = [
  'React', 'TypeScript', 'Vite', 'Node.js', 'Python',
  'PostgreSQL', 'Redis', 'Docker', 'AWS', 'Claude API',
];

const PROJECTS = [
  { name: 'AI агенты', desc: 'Автономные системы на Claude/GPT с инструментами и памятью.' },
  { name: 'Web платформы', desc: 'SaaS и dashboard от MVP до прода.' },
  { name: 'Open Source', desc: 'Контрибьюты, утилиты, экспериментальные хаки.' },
];

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="app">
      <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <div className="nav__inner">
          <a className="nav__logo" href="#top">
            <span className="nav__logo-icon">♞</span>
            <span>chessnok</span>
          </a>
          <div className="nav__links">
            <a href="#about">О себе</a>
            <a href="#stack">Стек</a>
            <a href="#projects">Проекты</a>
            <a href="#contact" className="nav__cta">Связаться</a>
          </div>
        </div>
      </nav>

      <header id="top" className="hero">
        <div className="hero__board" aria-hidden="true">
          {Array.from({ length: 64 }).map((_, i) => {
            const row = Math.floor(i / 8);
            const col = i % 8;
            const dark = (row + col) % 2 === 1;
            return <div key={i} className={`hero__cell ${dark ? 'hero__cell--dark' : ''}`} />;
          })}
        </div>
        <div className="hero__content">
          <span className="hero__tag">developer · maker · open source</span>
          <h1 className="hero__title">
            Код как <span className="hero__accent">шахматная партия</span>
          </h1>
          <p className="hero__sub">
            Привет, я <b>chessnok</b>. Строю продукты, AI-агентов и инструменты —
            с расчётом на много ходов вперёд.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects">Смотреть проекты</a>
            <a className="btn btn--ghost" href="https://github.com/chessnok" target="_blank" rel="noreferrer">
              GitHub →
            </a>
          </div>
        </div>
      </header>

      <section id="about" className="section">
        <div className="section__head">
          <span className="section__num">01</span>
          <h2>Что я делаю</h2>
        </div>
        <div className="grid grid--4">
          {FEATURES.map((f) => (
            <div key={f.title} className="card">
              <div className="card__icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="stack" className="section section--alt">
        <div className="section__head">
          <span className="section__num">02</span>
          <h2>Стек</h2>
        </div>
        <div className="stack">
          {STACK.map((s) => (
            <span key={s} className="chip">{s}</span>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <div className="section__head">
          <span className="section__num">03</span>
          <h2>Проекты</h2>
        </div>
        <div className="grid grid--3">
          {PROJECTS.map((p) => (
            <a key={p.name} className="project" href="https://github.com/chessnok" target="_blank" rel="noreferrer">
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <span className="project__arrow">→</span>
            </a>
          ))}
        </div>
      </section>

      <section id="contact" className="section section--cta">
        <h2>Сделаем ход вместе</h2>
        <p>Открыт к коллаборациям, найму, интересным задачам.</p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="mailto:fadin.edu@gmail.com">fadin.edu@gmail.com</a>
          <a className="btn btn--ghost" href="https://github.com/chessnok" target="_blank" rel="noreferrer">@chessnok</a>
        </div>
      </section>

      <footer className="footer">
        <span>♞ chessnok · {new Date().getFullYear()}</span>
        <span>built with React + Vite</span>
      </footer>
    </div>
  );
}

export default App;
