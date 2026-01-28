import styles from './page.module.css';

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function SanboIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function CNBCIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}

const highlights = [
  'Co-founder & CEO of X& — venture capital',
  'CEO of Sanbo — AI-powered VC platform',
  'CAIA Designee (Chartered Alternative Investment Analyst)',
  'Featured on CNBC',
];

const about = [
  { label: 'Sanbo', desc: 'AI platform helping global icons launch institutional VC funds. Partners include Kevin Hart, Simu Liu, and more.' },
  { label: 'X&', desc: 'Venture capital firm with offices in LA (El Segundo) and Tokyo. Mission: create the first Decacorn.' },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.glow} />
      <div className={styles.glow2} />
      <main className={styles.card}>
        <div className={styles.avatarContainer}>
          <div className={styles.avatar}>TN</div>
        </div>

        <h1 className={styles.name}>Tashi Nakanishi</h1>
        <p className={styles.title}>Co-founder & CEO</p>
        <p className={styles.company}>X& · Sanbo</p>
        <p className={styles.location}>Los Angeles, CA</p>

        <div className={styles.divider} />

        <p className={styles.bio}>
          Building at the intersection of AI, venture capital, and celebrity-powered
          investment platforms. From family offices to institutional VC funds —
          reimagining how global icons invest in the future.
        </p>

        <div className={styles.divider} />

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Highlights</h2>
          <div className={styles.highlightsList}>
            {highlights.map((item, i) => (
              <div key={i} className={styles.highlightItem}>
                <ArrowIcon />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        <div className={styles.divider} />

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Ventures</h2>
          <div className={styles.ventureCards}>
            {about.map((item, i) => (
              <div key={i} className={styles.ventureCard}>
                <span className={styles.ventureLabel}>{item.label}</span>
                <span className={styles.ventureDesc}>{item.desc}</span>
              </div>
            ))}
          </div>
        </section>

        <div className={styles.divider} />

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Press</h2>
          <a
            href="https://www.cnbc.com/video/2025/09/17/venture-capital-platform-for-celebrities.html"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.pressItem}
          >
            <CNBCIcon />
            <div className={styles.pressContent}>
              <span className={styles.pressTitle}>AI meets A-List: Inside X&apos;s celebrity-backed venture strategy</span>
              <span className={styles.pressSource}>CNBC</span>
            </div>
          </a>
        </section>

        <div className={styles.divider} />

        <div className={styles.socialLinks}>
          <a href="https://www.linkedin.com/in/tashinakanishi" target="_blank" rel="noopener noreferrer" className={styles.socialButton}>
            <LinkedInIcon />
            <span>LinkedIn</span>
          </a>
          <a href="https://www.sanbo.io" target="_blank" rel="noopener noreferrer" className={styles.socialButton}>
            <SanboIcon />
            <span>sanbo.io</span>
          </a>
        </div>
      </main>

      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} Tashi Nakanishi</span>
      </footer>
    </div>
  );
}
