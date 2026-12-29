import { useState, useEffect } from 'react'
import {
  Home, GraduationCap, Swords, Trophy, User,
  Brain, Users, Puzzle, BookOpen, History,
  Settings, ChevronRight, Crown, Flame, Target,
  WifiOff, Play, Star, Clock
} from 'lucide-react'
import './App.css'

type Page = 'home' | 'learn' | 'play' | 'puzzles' | 'profile'

const navigation = [
  { id: 'home', label: 'Асосӣ', icon: Home },
  { id: 'learn', label: 'Омӯзиш', icon: GraduationCap },
  { id: 'play', label: 'Бозӣ', icon: Swords },
  { id: 'puzzles', label: 'Машқҳо', icon: Puzzle },
  { id: 'profile', label: 'Профил', icon: User },
] as const

function App() {
  const [page, setPage] = useState<Page>('home')
  const [online, setOnline] = useState(navigator.onLine)

  useEffect(() => {
    const on = () => setOnline(true)
    const off = () => setOnline(false)

    window.addEventListener('online', on)
    window.addEventListener('offline', off)

    return () => {
      window.removeEventListener('online', on)
      window.removeEventListener('offline', off)
    }
  }, [])

  const changePage = (next: Page) => {
    setPage(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const titles: Record<Page, string> = {
    home: 'Асосӣ',
    learn: 'Академияи шоҳмот',
    play: 'Интихоби бозӣ',
    puzzles: 'Машқҳои тактикӣ',
    profile: 'Профили ман',
  }

  return (
    <main className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">♟</div>
          <div>
            <h1>ChessWorld</h1>
            <span>OFFLINE EDITION</span>
          </div>
        </div>

        <button className="settings-button" aria-label="Танзимот">
          <Settings size={21} />
        </button>
      </header>

      <div className="connection">
        <span className={online ? 'status-dot' : 'status-dot offline'} />
        {online ? 'Омода барои истифода' : 'Реҷаи бе интернет'}
        <WifiOff size={15} />
      </div>

      <section className="page-heading">
        <div>
          <span className="eyebrow">CHESSWORLD PRO</span>
          <h2>{titles[page]}</h2>
        </div>
        <div className="avatar">♟</div>
      </section>

      {page === 'home' && (
        <>
          <section className="welcome-card">
            <div className="welcome-content">
              <span className="gold-label">ХУШ ОМАДӢ БА CHESSWORLD</span>
              <h2>Ақли худро<br />қавӣ гардон!</h2>
              <p>Омӯз, тамрин кун ва устоди шоҳмот шав.</p>
              <button className="gold-button" onClick={() => changePage('play')}>
                <Play size={17} fill="currentColor" />
                Бозиро оғоз кун
              </button>
            </div>
            <div className="hero-piece">♞</div>
            <div className="hero-glow" />
          </section>

          <section className="stats-grid">
            <div className="stat-card">
              <Crown size={20} />
              <strong>1000</strong>
              <span>Рейтинги Elo</span>
            </div>
            <div className="stat-card">
              <Flame size={20} />
              <strong>0 рӯз</strong>
              <span>Пайдарпайӣ</span>
            </div>
            <div className="stat-card">
              <Trophy size={20} />
              <strong>0</strong>
              <span>Ғалабаҳо</span>
            </div>
          </section>

          <section className="section">
            <div className="section-title">
              <h3>Бозӣ кардан</h3>
              <span>PLAY</span>
            </div>
            <div className="feature-grid">
              <button className="feature-card ai-card" onClick={() => changePage('play')}>
                <div className="feature-icon"><Brain /></div>
                <strong>Бо компютер</strong>
                <span>Stockfish AI</span>
                <ChevronRight className="feature-arrow" />
              </button>
              <button className="feature-card friend-card" onClick={() => changePage('play')}>
                <div className="feature-icon"><Users /></div>
                <strong>Бо дӯст</strong>
                <span>Ду бозигар</span>
                <ChevronRight className="feature-arrow" />
              </button>
            </div>
          </section>

          <section className="section">
            <div className="section-title">
              <h3>Омӯзиши шоҳмот</h3>
              <button onClick={() => changePage('learn')}>Ҳамааш <ChevronRight size={15} /></button>
            </div>
            <div className="learning-card" onClick={() => changePage('learn')}>
              <div className="learning-icon"><BookOpen /></div>
              <div className="learning-info">
                <strong>Аз сифр омӯз</strong>
                <span>Қоидаҳо ва ҳаракати муҳраҳо</span>
                <div className="progress-track"><div /></div>
                <small>0% анҷом ёфтааст</small>
              </div>
              <ChevronRight />
            </div>
          </section>

          <section className="section">
            <div className="section-title">
              <h3>Машқи ҳаррӯза</h3>
              <Target size={19} className="gold-text" />
            </div>
            <button className="daily-card" onClick={() => changePage('puzzles')}>
              <div className="daily-icon"><Puzzle /></div>
              <div>
                <strong>Ақли худро санҷ!</strong>
                <span>Машқҳои тактикӣ ҳал кун</span>
              </div>
              <ChevronRight />
            </button>
          </section>
        </>
      )}

      {page === 'learn' && (
        <section className="section page-content">
          <p className="muted">Барномаи омӯзиш аз сатҳи ибтидоӣ то пешрафта.</p>
          {[
            ['01', 'Шиносоӣ бо шоҳмот', 'Тахта ва муҳраҳо'],
            ['02', 'Ҳаракати муҳраҳо', 'Ҳамаи қоидаҳои ҳаракат'],
            ['03', 'Шоҳ ва мот', 'Ғолиб шудан дар бозӣ'],
            ['04', 'Тактикаҳо', 'Fork, Pin ва Skewer'],
            ['05', 'Дебютҳо', 'Italian, Sicilian ва дигар'],
            ['06', 'Стратегия', 'Нақшаи бозӣ'],
            ['07', 'Эндшпил', 'Бозии охир'],
          ].map(([number, title, description]) => (
            <button className="lesson-item" key={number}>
              <span className="lesson-number">{number}</span>
              <span className="lesson-info">
                <strong>{title}</strong>
                <small>{description}</small>
              </span>
              <LockIcon />
            </button>
          ))}
        </section>
      )}

      {page === 'play' && (
        <section className="section page-content">
          <p className="muted">Тарзи бозиро интихоб намо.</p>
          <button className="mode-card" onClick={() => alert('Бозӣ бо Stockfish дар марҳилаи оянда фаъол мешавад.')}>
            <Brain /><div><strong>Бозӣ бо AI</strong><span>Компютер ҳамчун рақиб</span></div><ChevronRight />
          </button>
          <button className="mode-card" onClick={() => alert('Реҷаи ду нафар дар як телефон дар марҳилаи оянда фаъол мешавад.')}>
            <Users /><div><strong>Ду нафар дар як телефон</strong><span>Бе интернет бозӣ кунед</span></div><ChevronRight />
          </button>
          <button className="mode-card" onClick={() => alert('Пайвасти Wi-Fi ва Bluetooth дар марҳилаи оянда сохта мешавад.')}>
            <Swords /><div><strong>Ду телефон</strong><span>Bluetooth ё Wi-Fi бе интернет</span></div><ChevronRight />
          </button>
          <div className="notice"><WifiOff size={18} /> Ҳамаи ин реҷаҳо барои кори офлайн тарҳрезӣ мешаванд.</div>
        </section>
      )}

      {page === 'puzzles' && (
        <section className="section page-content">
          <div className="puzzle-banner">
            <Puzzle size={38} />
            <h3>Устоди тактика шав!</h3>
            <p>Ҳар рӯз машқ кун ва маҳорати худро баланд бардор.</p>
          </div>
          {['Мат дар як ҳаракат', 'Мат дар ду ҳаракат', 'Fork — ҳамлаи дугона', 'Pin — бастани муҳра', 'Skewer — ҳамлаи хаттӣ'].map((item, i) => (
            <button className="lesson-item" key={item}>
              <span className="lesson-number">{i + 1}</span>
              <span className="lesson-info"><strong>{item}</strong><small>Машқи тактикӣ</small></span>
              <Star size={18} className="gold-text" />
            </button>
          ))}
        </section>
      )}

      {page === 'profile' && (
        <section className="section page-content">
          <div className="profile-card">
            <div className="profile-avatar">♟</div>
            <h2>Бозигар</h2>
            <span className="muted">ChessWorld Offline</span>
            <div className="rating-number">1000 <small>ELO</small></div>
          </div>
          <div className="stats-grid profile-stats">
            <div className="stat-card"><Trophy /><strong>0</strong><span>Ғалаба</span></div>
            <div className="stat-card"><Clock /><strong>0</strong><span>Бозӣ</span></div>
            <div className="stat-card"><Star /><strong>0</strong><span>Дастовард</span></div>
          </div>
          <button className="mode-card"><History /><div><strong>Таърихи бозиҳо</strong><span>Бозиҳои гузаштаро бин</span></div><ChevronRight /></button>
          <button className="mode-card"><Settings /><div><strong>Танзимот</strong><span>Намуди тахта ва садо</span></div><ChevronRight /></button>
        </section>
      )}

      <footer className="footer">
        <span>CHESSWORLD OFFLINE</span>
        <p>Омӯз. Бозӣ кун. Ғолиб шав. ♟</p>
      </footer>

      <nav className="bottom-nav">
        {navigation.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={page === id ? 'nav-item active' : 'nav-item'}
            onClick={() => changePage(id)}
          >
            <Icon size={21} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </main>
  )
}

function LockIcon() {
  return <span className="lesson-arrow"><ChevronRight size={19} /></span>
}

export default App
