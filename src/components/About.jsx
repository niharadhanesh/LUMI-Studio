import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import LeafGlyph from './LeafGlyph.jsx'

const ROTATING_LINES = [
  'Here, everything is created with calm and intention.',
  'Every appointment starts with a conversation, not a checklist.',
  'Small studio, close attention, no rushed chairs.',
]

const ROTATING_IMAGES = [
  'https://picsum.photos/seed/lumi-treatment/300/300',
  'https://picsum.photos/seed/lumi-consult/300/300',
  'https://picsum.photos/seed/lumi-studio-chair/300/300',
]

export default function About() {
  const [lineIndex, setLineIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setLineIndex((i) => (i + 1) % ROTATING_LINES.length)
    }, 3200)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="about" className="about">
      <div className="container about-grid">
        <motion.div
          className="about-media"
          initial={{ opacity: 0, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg className="corner-mark corner-mark-tl" viewBox="0 0 60 60" aria-hidden="true">
            <path d="M2 24 V6 a4 4 0 0 1 4-4 H24" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="2" cy="24" r="2" fill="currentColor" />
          </svg>
          <svg className="corner-mark corner-mark-br" viewBox="0 0 60 60" aria-hidden="true">
            <path d="M58 36 V54 a4 4 0 0 1-4 4 H36" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="58" cy="36" r="2" fill="currentColor" />
          </svg>

          <div className="about-media-frame">
            <img
              src="https://www.shaadidukaan.com/vogue/wp-content/uploads/2020/03/download-23.jpg"
              alt="Clean, inviting salon treatment room — replace with your own studio photography"
            />
          </div>

          <motion.div
            className="about-badge"
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="about-badge-num">10+</span>
            <span className="about-badge-label">Years crafting confidence</span>
          </motion.div>
        </motion.div>

        <div className="about-copy">
          <motion.p
            className="eyebrow about-eyebrow"
            initial={{ y: 16, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.7 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <LeafGlyph /> About <em>us</em>
          </motion.p>

          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            Hi, I&rsquo;m Emma, founder of LUMI Studio.
          </motion.h2>

          <motion.p
            className="about-lead"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            My approach is simple — beauty should feel good, from the chair
            to the mirror. With years of experience across hairstyling,
            makeup and skincare, my passion is helping you feel confident in
            your own skin.
          </motion.p>

          <motion.div
            className="about-secondary"
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="about-rotator-photo">
              <AnimatePresence mode="wait">
                <motion.img
                  key={lineIndex}
                  src={ROTATING_IMAGES[lineIndex]}
                  alt="A guest at the salon — replace with your own studio photography"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
              </AnimatePresence>
            </div>
            <div className="about-rotator">
              <AnimatePresence mode="wait">
                <motion.p
                  key={lineIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  {ROTATING_LINES[lineIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .about { padding: clamp(80px, 12vw, 150px) 0; background: var(--beige); }
        .about-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: clamp(32px, 6vw, 96px); align-items: center;
        }
        .about-media { position: relative; }
        .about-media-frame { border-radius: 20px; overflow: hidden; }
        .about-media-frame img {
          width: 100%; border-radius: 20px; aspect-ratio: 5 / 6;
          object-fit: cover; box-shadow: var(--shadow);
          display: block;
        }

        .corner-mark {
          position: absolute;
          z-index: 2;
          width: clamp(46px, 5.4vw, 64px);
          height: clamp(46px, 5.4vw, 64px);
          color: var(--taupe-dark);
          pointer-events: none;
        }
        .corner-mark-tl { top: -14px; left: -14px; }
        .corner-mark-br { bottom: -14px; right: -14px; }

        .about-badge {
          position: absolute;
          z-index: 2;
          right: -18px;
          top: 32px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: clamp(92px, 11vw, 124px);
          height: clamp(92px, 11vw, 124px);
          border-radius: 50%;
          background: var(--cream);
          box-shadow: var(--shadow);
          text-align: center;
          padding: 10px;
        }
        .about-badge-num {
          font-family: var(--font-display);
          font-style: italic;
          font-size: clamp(24px, 2.6vw, 30px);
          color: var(--taupe-dark);
          line-height: 1;
        }
        .about-badge-label {
          margin-top: 6px;
          font-size: 10px;
          letter-spacing: 0.02em;
          line-height: 1.3;
          color: var(--ink-soft);
        }

        .about-eyebrow {
          font-family: var(--font-display); font-style: normal; font-size: 15px;
          text-transform: none; letter-spacing: 0.02em; color: var(--taupe-dark);
        }
        .about-eyebrow em { font-style: italic; }
        .about-copy h2 { margin-top: 14px; font-size: clamp(30px, 4vw, 46px); font-weight: 350; line-height: 1.2; }
        .about-lead { margin-top: 20px; font-size: 17px; color: var(--ink-soft); max-width: 440px; }
        .about-secondary {
          margin-top: 40px; display: flex; align-items: center; gap: 18px;
          padding-top: 32px; border-top: 1px solid var(--line);
        }
        .about-rotator-photo {
          position: relative;
          width: 64px;
          height: 64px;
          border-radius: 50%;
          overflow: hidden;
          flex-shrink: 0;
        }
        .about-rotator-photo img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .about-rotator {
          position: relative;
          min-height: 52px;
          display: flex;
          align-items: center;
        }
        .about-rotator p {
          font-family: var(--font-display);
          font-style: italic;
          font-size: 17px;
          line-height: 1.4;
          color: var(--ink);
          margin: 0;
        }
        @media (max-width: 860px) {
          .about-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 560px) {
          .about-badge {
            width: 84px;
            height: 84px;
            right: -10px;
            top: 20px;
          }
        }
      `}</style>
    </section>
  )
}