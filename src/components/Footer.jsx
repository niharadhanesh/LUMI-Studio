import { motion } from 'framer-motion'
import LeafGlyph from './LeafGlyph.jsx'

const reviews = [
  {
    quote: 'Walked in for a trim, left feeling like a completely new person.',
    name: 'Priya S.',
    role: 'Hair styling & color',
    avatar: 'https://picsum.photos/seed/lumi-review-priya/160/160',
  },
  {
    quote: 'My bridal makeover was better than I let myself imagine.',
    name: 'Anjali R.',
    role: 'Bridal makeover',
    avatar: 'https://picsum.photos/seed/lumi-review-anjali/160/160',
  },
  {
    quote: 'Calm, unhurried, and the results speak for themselves.',
    name: 'Meera K.',
    role: 'Skincare & facials',
    avatar: 'https://picsum.photos/seed/lumi-review-meera/160/160',
  },
]

function Stars() {
  return (
    <span className="stars" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 1.5l2.59 5.25 5.79.84-4.19 4.08.99 5.77L10 14.77l-5.18 2.67.99-5.77L1.62 7.59l5.79-.84L10 1.5z" />
        </svg>
      ))}
    </span>
  )
}

export default function Footer() {
  return (
    <>
      <section id="reviews" className="reviews">
        <div className="reviews-leaf" aria-hidden="true">
          <LeafGlyph />
        </div>

        <div className="container">
          <motion.div
            className="reviews-head"
            initial={{ y: 16, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.7 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow reviews-eyebrow"><LeafGlyph /> <em>Reviews</em></p>
            <h2>Loved by the faces we&rsquo;ve worked on</h2>
          </motion.div>

          <div className="reviews-grid">
            {reviews.map((r, i) => (
              <motion.div
                className="review-card"
                key={r.name}
                initial={{ y: 24, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="review-mark" aria-hidden="true">&ldquo;</span>
                <Stars />
                <p className="review-quote">&ldquo;{r.quote}&rdquo;</p>
                <div className="review-person">
                  <img src={r.avatar} alt="" className="review-avatar" />
                  <div>
                    <p className="review-name">{r.name}</p>
                    <p className="review-role">{r.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer id="book" className="footer">
        <div className="container">
          <motion.div
            className="footer-cta"
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="leaf-divider"><LeafGlyph /></div>
            <h2>Ready for your next look, only calmer</h2>
            <a href="#contact" className="btn btn-solid">
              Schedule a visit <span className="arrow">↗</span>
            </a>
          </motion.div>

          <div id="contact" className="footer-grid">
            <div>
              <p className="footer-logo">LUMI</p>
              <p className="footer-tag">Salon &amp; Makeover Studio</p>
              <div className="footer-social">
                <a href="#" aria-label="Instagram" className="footer-social-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a href="#" aria-label="Pinterest" className="footer-social-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M9.5 17c1-3 1.5-5.5 1.5-7a2.5 2.5 0 015 0c0 2-1 4-3 4" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="footer-col">
              <p className="eyebrow">Visit</p>
              <p>12 Willow Lane, Studio 3</p>
              <p>Open Tue &ndash; Sat, 10am &ndash; 7pm</p>
            </div>

            <div className="footer-col">
              <p className="eyebrow">Contact</p>
              <p>hello@lumistudio.com</p>
              <p>+1 (000) 000 0000</p>
            </div>

            <div className="footer-col">
              <p className="eyebrow">Follow</p>
              <p>Instagram</p>
              <p>Pinterest</p>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} LUMI Studio. All rights reserved.</p>
          </div>
        </div>

        <style>{`
          .footer { background: var(--ink); color: var(--cream); padding-top: clamp(70px, 10vw, 120px); }
          .footer-cta { text-align: center; padding-bottom: clamp(60px, 9vw, 100px); border-bottom: 1px solid rgba(247, 241, 230, 0.14); }
          .footer-cta .leaf-divider::before, .footer-cta .leaf-divider::after { background: rgba(247, 241, 230, 0.25); }
          .footer-cta h2 {
            margin-top: 20px; color: var(--cream); font-weight: 350;
            font-size: clamp(30px, 5vw, 54px); max-width: 640px; margin-left: auto; margin-right: auto;
          }
          .footer-cta .btn { margin-top: 30px; border-color: var(--cream); }
          .footer-grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr; gap: 32px; padding: 56px 0; }
          .footer-logo { font-family: var(--font-display); font-size: 26px; letter-spacing: 0.18em; }
          .footer-tag { margin-top: 10px; color: rgba(247, 241, 230, 0.6); font-size: 14px; }
          .footer-social { display: flex; gap: 10px; margin-top: 20px; }
          .footer-social-icon {
            width: 34px; height: 34px; border-radius: 50%;
            display: flex; align-items: center; justify-content: center;
            border: 1px solid rgba(247, 241, 230, 0.3); color: var(--cream);
            transition: background 0.35s ease, border-color 0.35s ease;
          }
          .footer-social-icon svg { width: 16px; height: 16px; }
          .footer-social-icon:hover { background: rgba(247, 241, 230, 0.12); border-color: rgba(247, 241, 230, 0.55); }
          .footer-col .eyebrow { color: rgba(247, 241, 230, 0.5); margin-bottom: 12px; }
          .footer-col p { color: rgba(247, 241, 230, 0.78); font-size: 14px; margin-bottom: 6px; }
          .footer-bottom { border-top: 1px solid rgba(247, 241, 230, 0.14); padding: 22px 0 30px; font-size: 12px; color: rgba(247, 241, 230, 0.5); }
          @media (max-width: 720px) {
            .footer-grid { grid-template-columns: 1fr 1fr; }
          }
        `}</style>
      </footer>

      <style>{`
        .reviews {
          position: relative;
          padding: clamp(60px, 9vw, 110px) 0;
          background: var(--beige);
          overflow: hidden;
        }
        .reviews-leaf {
          position: absolute;
          top: -6%;
          right: -3%;
          width: clamp(160px, 20vw, 260px);
          height: clamp(160px, 20vw, 260px);
          color: var(--sage);
          opacity: 0.12;
          transform: rotate(18deg);
          pointer-events: none;
        }
        .reviews-head { text-align: center; max-width: 560px; margin: 0 auto 44px; }
        .reviews-eyebrow {
          font-family: var(--font-display); font-style: normal; font-size: 15px;
          text-transform: none; letter-spacing: 0.02em; color: var(--taupe-dark);
          justify-content: center;
        }
        .reviews-eyebrow em { font-style: italic; }
        .reviews-head h2 {
          margin-top: 12px; font-size: clamp(26px, 3.6vw, 38px);
          font-weight: 350; line-height: 1.25;
        }
        .reviews-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        .review-card {
          position: relative;
          background: var(--cream);
          border-radius: 18px;
          padding: 32px 28px 26px;
          box-shadow: 0 20px 40px -28px rgba(34, 29, 24, 0.35);
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }
        .review-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 26px 50px -26px rgba(34, 29, 24, 0.4);
        }
        .review-mark {
          position: absolute;
          top: 10px;
          right: 22px;
          font-family: var(--font-display);
          font-size: 64px;
          line-height: 1;
          color: var(--taupe);
          opacity: 0.28;
        }
        .stars {
          display: flex;
          gap: 3px;
          color: var(--rose);
          margin-bottom: 16px;
        }
        .stars svg { width: 14px; height: 14px; }
        .review-quote {
          font-family: var(--font-display); font-style: italic;
          font-size: 17px; line-height: 1.55; color: var(--ink);
          min-height: 84px;
        }
        .review-person {
          display: flex; align-items: center; gap: 12px;
          margin-top: 22px; padding-top: 18px;
          border-top: 1px solid var(--line);
        }
        .review-avatar {
          width: 42px; height: 42px; border-radius: 50%;
          object-fit: cover; flex-shrink: 0;
          border: 2px solid var(--cream);
          box-shadow: 0 0 0 1px var(--line);
        }
        .review-name {
          font-size: 13px; font-weight: 500; color: var(--ink);
        }
        .review-role {
          margin-top: 2px; font-size: 11.5px;
          letter-spacing: 0.03em; color: var(--ink-soft);
        }
        @media (max-width: 780px) {
          .reviews-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  )
}