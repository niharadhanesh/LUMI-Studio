import { motion } from 'framer-motion'
import LeafGlyph from './LeafGlyph.jsx'

const shots = [
  { src: 'https://www.shaadidukaan.com/vogue/wp-content/uploads/2020/04/New-curly-hairstyle-for-brides.jpg', label: 'Hair styling' },
  { src: 'https://cdn0.weddingwire.in/article/5011/original/1280/jpg/71105-muslim-bridal-look-tripti-malhotra-makeup.jpeg', label: 'Makeover' },
  { src: 'https://wonderskincare.in/cdn/shop/articles/portrait-woman-with-facial-mask-half-face.jpg?v=1720866809&width=2048', label: 'Skincare' },
  { src: 'https://i.pinimg.com/736x/30/cf/bf/30cfbfeeec21d4905b51861e710a72ec.jpg', label: 'Bridal' },
]

export default function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <motion.p
          className="eyebrow gallery-eyebrow"
          initial={{ y: 16, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <LeafGlyph /> <em>Gallery</em>
        </motion.p>

        <div className="gallery-grid">
          {shots.map((shot, i) => (
            <motion.div
              key={shot.label}
              className="gallery-item"
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              style={i % 2 === 1 ? { marginTop: 36 } : undefined}
            >
              <img src={shot.src} alt="" />
              <span className="gallery-pill">{shot.label}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .gallery { padding: clamp(60px, 10vw, 100px) 0; background: var(--cream); }
        .gallery-eyebrow {
          margin-bottom: 28px; font-family: var(--font-display); font-style: normal;
          font-size: 15px; text-transform: none; letter-spacing: 0.02em; color: var(--taupe-dark);
        }
        .gallery-eyebrow em { font-style: italic; }
        .gallery-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
        .gallery-item { position: relative; border-radius: 14px; overflow: hidden; aspect-ratio: 3 / 4; }
        .gallery-item img { width: 100%; height: 100%; object-fit: cover; }
        .gallery-pill {
          position: absolute; left: 12px; bottom: 12px; padding: 8px 14px;
          border-radius: 999px; background: rgba(247, 241, 230, 0.92);
          backdrop-filter: blur(6px); font-size: 12px; color: var(--ink);
        }
        @media (max-width: 720px) {
          .gallery-grid { grid-template-columns: repeat(2, 1fr); }
          .gallery-item { margin-top: 0 !important; }
        }
      `}</style>
    </section>
  )
}