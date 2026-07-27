import { motion } from 'framer-motion'

const preview = []

export default function ServicesMobilePromo() {
  return (
    <div className="promo-stack">
      {preview.map((item, i) => (
        <motion.div
          className="promo-card"
          key={item.label}
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={item.image} alt="A guest receiving a treatment — replace with your own salon photography" />
          <span className="promo-pill">{item.label}</span>
        </motion.div>
      ))}

      <style>{`
        .promo-stack { display: none; }
        @media (max-width: 640px) {
          .promo-stack { display: flex; flex-direction: column; gap: 14px; margin-bottom: 20px; }
          .promo-card { position: relative; border-radius: 16px; overflow: hidden; aspect-ratio: 16 / 10; }
          .promo-card img { width: 100%; height: 100%; object-fit: cover; }
          .promo-pill {
            position: absolute; left: 14px; bottom: 14px; padding: 10px 16px;
            border-radius: 999px; background: rgba(247, 241, 230, 0.92);
            backdrop-filter: blur(6px); font-size: 12.5px; color: var(--ink);
          }
        }
      `}</style>
    </div>
  )
}