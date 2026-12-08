import { useEffect, useRef, useState } from 'react'
import pasFoto from './assets/Pas Foto.jpg'
import ScrollReveal from './components/ScrollReveal'
import SkillLogo from './components/SkillLogo'
import { BIO_DATA } from './data/bioData'
import './App.css'

const NAV_ITEMS = [
  { id: 'tentang', label: 'Tentang' },
  { id: 'pendidikan', label: 'Pendidikan' },
  { id: 'keahlian', label: 'Keahlian' },
  { id: 'kontak', label: 'Kontak' },
]

function ArrowDownIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 5v14M5 12l7 7 7-7" />
    </svg>
  )
}

function ArrowUpRightIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  )
}

function ChevronIcon({ direction = 'right' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      {direction === 'left' ? <path d="m15 18-6-6 6-6" /> : <path d="m9 18 6-6-6-6" />}
    </svg>
  )
}

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeSection, setActiveSection] = useState('tentang')
  const [showNavbar, setShowNavbar] = useState(false)
  const [isPhotoMerged, setIsPhotoMerged] = useState(false)
  const heroNameRef = useRef(null)
  const heroPhotoRef = useRef(null)
  const skillsTrackRef = useRef(null)

  const scrollSkills = (direction) => {
    if (!skillsTrackRef.current) return
    skillsTrackRef.current.scrollBy({
      left: direction * 260,
      behavior: 'smooth',
    })
  }

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0
      setScrollProgress(progress)

      if (heroNameRef.current) {
        const nameRect = heroNameRef.current.getBoundingClientRect()
        setShowNavbar(nameRect.top <= 68)
      } else {
        setShowNavbar(scrollTop > 140)
      }

      if (heroPhotoRef.current) {
        const photoRect = heroPhotoRef.current.getBoundingClientRect()
        setIsPhotoMerged(photoRect.top <= 96)
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean)
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="page">
      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-fill"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <header
        className={`site-header ${showNavbar ? 'is-visible' : ''}`}
        aria-hidden={!showNavbar}
      >
        <div className="container header-inner">
          <a href="#beranda" className="brand" tabIndex={showNavbar ? 0 : -1}>
            <img
              src={pasFoto}
              alt={`Foto ${BIO_DATA.name}`}
              className="brand-avatar"
            />
            <span className="brand-name">{BIO_DATA.name}</span>
          </a>

          <nav className="nav-links" aria-label="Navigasi Riwayat Hidup">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                tabIndex={showNavbar ? 0 : -1}
                className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="page-content">
        {/* Hero */}
        <section id="beranda" className="hero-section">
          <div className="hero-animated-bg" aria-hidden="true" />
          <div className="hero-bottom-fade" aria-hidden="true" />

          <div className="container hero-container">
            <div className="hero-grid">
              <div className="hero-main">
                <div className="hero-badge hero-enter">
                  <span className="status-dot" aria-hidden="true" />
                  <span>{BIO_DATA.availability}</span>
                </div>

                <h1 className="hero-title hero-enter hero-delay-1">
                  <span
                    ref={heroNameRef}
                    className={`hero-name-text ${showNavbar ? 'is-merged' : ''}`}
                  >
                    {BIO_DATA.name}
                  </span>
                  <span className="hero-role">{BIO_DATA.role}</span>
                </h1>

                <p className="hero-summary hero-enter hero-delay-2">{BIO_DATA.heroSummary}</p>

                <div className="hero-actions hero-enter hero-delay-3">
                  <a href="#tentang" className="btn-maroon">
                    <span>Telusuri Riwayat Hidup</span>
                    <span className="btn-icon">
                      <ArrowDownIcon />
                    </span>
                  </a>
                  <a href="#kontak" className="btn-outline">
                    Hubungi Saya
                  </a>
                </div>

                <div className="hero-stats hero-enter hero-delay-4">
                  {BIO_DATA.highlights.map((item) => (
                    <div key={item.label} className="stat-item">
                      <span className="stat-value">{item.value}</span>
                      <span className="stat-label">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="hero-photo-wrap hero-enter hero-delay-2">
                <figure
                  ref={heroPhotoRef}
                  className={`hero-photo-frame ${isPhotoMerged ? 'is-merged' : ''}`}
                >
                  <img
                    src={pasFoto}
                    alt={`Pas foto ${BIO_DATA.name}`}
                    className="hero-photo"
                  />
                  <figcaption className="hero-photo-caption">
                    <span className="photo-caption-name">{BIO_DATA.name}</span>
                    <span className="photo-caption-loc">{BIO_DATA.location}</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Tentang */}
        <section id="tentang" className="section section-about">
          <div className="container">
            <ScrollReveal variant="fade-up">
              <div className="section-head">
                <h2 className="section-title">Tentang Saya</h2>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="line-draw" delay={100}>
              <div className="maroon-rule" />
            </ScrollReveal>

            <div className="about-grid">
              <div className="about-narrative">
                {BIO_DATA.about.paragraphs.map((text, idx) => (
                  <ScrollReveal key={idx} variant="fade-up" delay={idx * 120}>
                    <p className="body-paragraph">{text}</p>
                  </ScrollReveal>
                ))}
              </div>

              <ScrollReveal variant="fade-up" delay={180}>
                <aside className="facts-card">
                  <h3 className="facts-title">Biodata Ringkas</h3>
                  <dl className="facts-list">
                    {BIO_DATA.about.facts.map((fact) => (
                      <div key={fact.label} className="fact-row">
                        <dt>{fact.label}</dt>
                        <dd>{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                </aside>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Pendidikan & Pelatihan */}
        <section id="pendidikan" className="section section-education">
          <div className="container">
            <ScrollReveal variant="fade-up">
              <div className="section-head">
                <h2 className="section-title">Pendidikan & Pelatihan</h2>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="line-draw" delay={100}>
              <div className="maroon-rule" />
            </ScrollReveal>

            <div className="edu-grid">
              {BIO_DATA.education.map((edu, idx) => (
                <ScrollReveal key={edu.id} variant="fade-up" delay={idx * 120}>
                  <article className="minimal-card">
                    <span className="card-period">{edu.period}</span>
                    <h3 className="card-title">{edu.degree}</h3>
                    <p className="card-subtitle">{edu.institution}</p>
                    <p className="card-note">{edu.note}</p>
                    <p className="card-desc">{edu.description}</p>
                  </article>
                </ScrollReveal>
              ))}
            </div>

            <div className="cert-block">
              <ScrollReveal variant="fade-up">
                <h3 className="subblock-title">Pelatihan & Kompetensi (BBPVP Bekasi)</h3>
              </ScrollReveal>
              <div className="cert-grid">
                {BIO_DATA.certifications.map((cert, idx) => (
                  <ScrollReveal key={cert.id} variant="fade-up" delay={idx * 90}>
                    <div className="cert-card">
                      <span className="cert-year">{cert.year}</span>
                      <h4 className="cert-title">{cert.title}</h4>
                      <p className="cert-issuer">{cert.issuer}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Keahlian & Karya Pilihan */}
        <section id="keahlian" className="section section-skills">
          <div className="container">
            <ScrollReveal variant="fade-up">
              <div className="section-head">
                {/* <span className="section-eyebrow"></span> */}
                <h2 className="section-title">Keahlian & Perangkat</h2>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="line-draw" delay={100}>
              <div className="maroon-rule" />
            </ScrollReveal>

            <div className="skill-carousel-header">
              <span className="skill-carousel-hint">Geser ke samping untuk melihat keahlian</span>
              <div className="skill-carousel-controls">
                <button
                  type="button"
                  className="carousel-nav-btn"
                  aria-label="Geser keahlian ke kiri"
                  onClick={() => scrollSkills(-1)}
                >
                  <ChevronIcon direction="left" />
                </button>
                <button
                  type="button"
                  className="carousel-nav-btn"
                  aria-label="Geser keahlian ke kanan"
                  onClick={() => scrollSkills(1)}
                >
                  <ChevronIcon direction="right" />
                </button>
              </div>
            </div>

            <div
              ref={skillsTrackRef}
              className="skill-carousel-track"
              role="region"
              aria-label="Daftar keahlian yang dapat digeser ke samping"
            >
              {BIO_DATA.skillLogos.map((skill, idx) => (
                <ScrollReveal
                  key={skill.id}
                  variant="fade-up"
                  delay={idx * 45}
                  className="skill-carousel-slide"
                >
                  <article className="skill-logo-card" tabIndex={0}>
                    <div className="skill-logo-top">
                      <div className="skill-logo-icon">
                        <SkillLogo id={skill.id} />
                      </div>
                      <span className="skill-logo-cat">{skill.category}</span>
                    </div>
                    <h3 className="skill-logo-name">{skill.name}</h3>
                    <p className="skill-logo-note">{skill.note}</p>
                  </article>
                </ScrollReveal>
              ))}
            </div>

            <div className="works-grid">
              {BIO_DATA.works.map((work, idx) => (
                <ScrollReveal key={work.id} variant="fade-up" delay={idx * 110}>
                  <article className="work-card">
                    <div className="work-top">
                      <span className="work-tag">{work.tag}</span>
                      <span className="work-year">{work.year}</span>
                    </div>
                    <h3 className="work-title">{work.title}</h3>
                    <p className="work-desc">{work.description}</p>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Kontak */}
        <section id="kontak" className="section section-contact">
          <div className="container">
            <ScrollReveal variant="scale-in">
              <div className="contact-banner">
                <div className="contact-copy">
                  <span className="section-eyebrow eyebrow-light"></span>
                  <h2 className="contact-title">Mari Berdiskusi & Berkolaborasi</h2>
                  <p className="contact-desc">
                    Jika Anda tertarik berdiskusi mengenai pengembangan web fullstack, desain grafis,
                    video editing, maupun jaringan, silakan hubungi saya melalui kontak atau media sosial berikut.
                  </p>
                </div>

                <div className="contact-links">
                  <a href={`mailto:${BIO_DATA.contact.email}`} className="contact-link-card">
                    <span className="contact-link-label">Email Pribadi</span>
                    <span className="contact-link-value">
                      {BIO_DATA.contact.email}
                      <ArrowUpRightIcon />
                    </span>
                  </a>
                  <a href={`tel:${BIO_DATA.contact.phone}`} className="contact-link-card">
                    <span className="contact-link-label">Telepon / WhatsApp</span>
                    <span className="contact-link-value">
                      {BIO_DATA.contact.phone}
                      <ArrowUpRightIcon />
                    </span>
                  </a>
                  <a
                    href={BIO_DATA.contact.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-link-card"
                  >
                    <span className="contact-link-label">GitHub</span>
                    <span className="contact-link-value">
                      {BIO_DATA.contact.githubLabel}
                      <ArrowUpRightIcon />
                    </span>
                  </a>
                </div>

                <div className="contact-socials">
                  {BIO_DATA.contact.socials.map((soc) => (
                    <a
                      key={soc.id}
                      href={soc.url}
                      target="_blank"
                      rel="noreferrer"
                      className="social-pill"
                    >
                      <span className="social-pill-label">{soc.label}</span>
                      <span className="social-pill-handle">
                        {soc.handle}
                        <ArrowUpRightIcon />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} {BIO_DATA.name}</span>
          <span>Riwayat Hidup • {BIO_DATA.location}</span>
        </div>
      </footer>
    </div>
  )
}
