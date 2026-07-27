import { motion } from 'framer-motion'

const TICKER_WORDS = [
  'CERTIFIED STYLISTS',
  'BRIDAL SPECIALISTS',
  'PREMIUM PRODUCTS',
  'CRUELTY-FREE',
]

export default function Hero() {
  return (
    <section id="top" className="hero-wrap">
      <div className="hero">
        <div className="hero-media">
          <motion.img
            src="https://i.pinimg.com/1200x/86/8b/48/868b488f6c7e3276c2677bd9a06f515e.jpg"
            alt="Portrait with eyes closed, warm studio light — replace with your own salon photography"
            initial={{ scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            className="hero-glow"
            animate={{ opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="hero-vignette" />
          <div className="hero-scrim" />
        </div>

        <div className="hero-content container">
          <motion.div
            className="hero-topline"
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="hero-kicker">
              A calm and elegant space for hair, skin and makeover artistry
            </p>

            <a href="#book" className="btn btn-solid">
              Schedule a visit <span className="arrow">↗</span>
            </a>
          </motion.div>

          <motion.h1
            className="hero-headline"
            initial={{ y: 28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            Beauty in
            <br />
            <em>simplicity</em>
          </motion.h1>

          <motion.p
            className="hero-sub"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            Hair, skin &amp; makeover artistry. Timeless results.
          </motion.p>
        </div>
      </div>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {TICKER_WORDS.map((word, i) => (
            <span className="ticker-item" key={`${word}-${i}`}>
              {word}
              {i < TICKER_WORDS.length - 1 && <span className="ticker-dot">•</span>}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        .hero-wrap { position: relative; }
        .hero {
          position: relative; min-height: 100vh;
          display: flex; align-items: flex-end; overflow: hidden;
        }
        .hero-media { position: absolute; inset: 0; }
        .hero-media img { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; }
        .hero-glow {
          position: absolute; inset: 0;
          background: radial-gradient(60% 50% at 70% 30%, rgba(255,240,224,0.5), transparent 70%);
          mix-blend-mode: soft-light; pointer-events: none;
        }
        .hero-vignette {
          position: absolute; inset: 0;
          background: linear-gradient(180deg,
            rgba(34,29,24,0.18) 0%, rgba(34,29,24,0.05) 30%,
            rgba(247,241,230,0.05) 60%, rgba(247,241,230,0.95) 100%);
        }
        /* Extra darkening focused behind the text block, so the copy
           stays legible regardless of what's underneath in the photo. */
        .hero-scrim {
          position: absolute; inset: 0;
          background: linear-gradient(0deg,
            rgba(20,16,12,0.62) 0%, rgba(20,16,12,0.4) 22%,
            rgba(20,16,12,0.08) 48%, rgba(20,16,12,0) 68%);
          pointer-events: none;
        }
        .hero-content { position: relative; z-index: 2; width: 100%; padding-bottom: clamp(48px,7vw,96px); }
        .hero-topline {
          display: flex; flex-direction: column; align-items: flex-start;
          gap: 20px; margin-bottom: clamp(28px,6vw,64px);
        }
        .hero-kicker {
          max-width: 340px; font-size: clamp(14px,1.2vw,17px); line-height: 1.7;
          color: #fdfaf3;
          text-shadow: 0 2px 14px rgba(0,0,0,0.45);
        }
        .hero-topline .btn {
          padding: 14px 30px; font-size: clamp(14px,1vw,16px); white-space: nowrap;
          background: var(--cream); color: var(--ink); border-color: var(--cream);
        }
        .hero-topline .btn:hover {
          background: var(--taupe-dark); border-color: var(--taupe-dark); color: var(--cream);
        }
        .hero-headline {
          font-size: clamp(56px,10vw,132px); line-height: .98; font-weight: 350;
          color: #fffdf8;
          text-shadow: 0 6px 30px rgba(0,0,0,0.5);
        }
        .hero-headline em { font-style: italic; }
        .hero-sub {
          margin-top: 22px; font-size: clamp(15px,1.6vw,19px);
          color: #f6efe1;
          text-shadow: 0 2px 14px rgba(0,0,0,0.45);
          max-width: 440px;
        }
        .ticker {
          position: relative; z-index: 3; background: var(--cream);
          border-bottom: 1px solid var(--line); padding: 24px 16px;
        }
        .ticker-track {
          display: flex; justify-content: center; align-items: center;
          flex-wrap: wrap; gap: 24px clamp(16px, 3vw, 48px);
          max-width: 1200px; margin: 0 auto;
        }
        .ticker-item {
          display: inline-flex; align-items: center; gap: clamp(16px, 3vw, 48px);
          font-family: var(--font-display); font-style: italic;
          font-size: clamp(13px, 1.2vw, 15px); letter-spacing: .04em;
          white-space: nowrap; color: var(--olive);
        }
        .ticker-dot { font-style: normal; color: var(--taupe); }
        @media (max-width: 720px) {
          .hero { align-items: flex-end; }
          .hero-kicker { max-width: 100%; }
          .hero-headline { font-size: clamp(44px,14vw,72px); }
          .ticker-track { justify-content: center; }
          .ticker-dot { display: none; }
        }
      `}</style>
    </section>
  )
}