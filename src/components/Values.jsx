import { motion } from 'framer-motion'
import LeafGlyph from './LeafGlyph.jsx'
import MonsteraLeaf from './MonsteraLeaf.jsx'

export default function Values() {
  return (
    <section className="values">
      <motion.div
        className="values-leaf leaf-tr"
        aria-hidden="true"
        initial={{ opacity: 0, rotate: 8 }}
        whileInView={{ opacity: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        animate={{ y: [0, -10, 0] }}
      >
        <MonsteraLeaf holeColor="var(--cream)" />
      </motion.div>

      <motion.div
        className="values-leaf leaf-bl"
        aria-hidden="true"
        initial={{ opacity: 0, rotate: -6 }}
        whileInView={{ opacity: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        animate={{ y: [0, 8, 0] }}
      >
        <MonsteraLeaf holeColor="var(--cream)" />
      </motion.div>

      <div className="container">
        <motion.div
          className="leaf-divider values-divider"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <LeafGlyph />
        </motion.div>

        <motion.p
          className="values-text"
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          Our <em>goal</em> is to provide a holistic experience that{' '}
          <em>leaves you</em> looking and feeling <LeafGlyph /> your best
        </motion.p>
      </div>

      <style>{`
        .values {
          position: relative;
          padding: clamp(70px, 10vw, 140px) 0;
          background: var(--cream);
        }
        .values-leaf {
          position: absolute;
          z-index: 0;
          color: var(--sage);
          opacity: 0.4;
          pointer-events: none;
        }
        .values-leaf svg {
          width: 100%;
          height: 100%;
          display: block;
        }
        .leaf-tr {
          top: 20px;
          right: -60px;
          width: clamp(240px, 30vw, 420px);
          height: clamp(300px, 38vw, 540px);
          transform: rotate(12deg);
        }
        .leaf-bl {
          bottom: -100px;
          left: -80px;
          width: clamp(180px, 22vw, 300px);
          height: clamp(220px, 28vw, 380px);
          transform: rotate(-160deg) scaleX(-1);
          opacity: 0.3;
        }
        .values-divider {
          position: relative;
          z-index: 1;
          margin-bottom: 28px;
          font-size: 20px;
        }
        .values-text {
          position: relative;
          z-index: 1;
          font-family: var(--font-display);
          font-weight: 350;
          font-size: clamp(26px, 4vw, 46px);
          line-height: 1.3;
          text-align: center;
          max-width: 860px;
          margin: 0 auto;
          color: var(--ink);
        }
        .values-text em {
          font-style: italic;
        }
        @media (max-width: 640px) {
          .leaf-tr {
            width: 220px;
            height: 280px;
            top: 10px;
            right: -70px;
          }
          .leaf-bl {
            width: 160px;
            height: 200px;
            bottom: -60px;
            left: -70px;
          }
        }
      `}</style>
    </section>
  )
}