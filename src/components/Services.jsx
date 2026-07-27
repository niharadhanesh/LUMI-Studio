import { useState } from 'react'
import { motion } from 'framer-motion'
import { services } from '../data/services.js'
import LeafGlyph from './LeafGlyph.jsx'
import ServicesMobilePromo from './ServicesMobilePromo.jsx'

function ServiceCard({ service, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.a
      href={`#${service.id}`}
      className="service-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="service-media">
        <img src={service.image} alt="" className="service-img base" />
        <img
          src={service.hoverImage}
          alt=""
          className="service-img hover"
          style={{ opacity: hovered ? 1 : 0 }}
        />
        <div className="service-scrim" />
      </div>

      <div className="service-copy">
        <div>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
        </div>
        <span className="service-arrow" data-hovered={hovered}>
          &#8599;
        </span>
      </div>

      <style>{`
        .service-card {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          border-radius: 18px;
          overflow: hidden;
          aspect-ratio: 3 / 4;
          background: var(--beige);
          box-shadow: var(--shadow);
        }
        .service-media {
          position: absolute;
          inset: 0;
        }
        .service-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: opacity 0.7s ease, transform 0.9s ease;
        }
        .service-img.base {
          opacity: 1;
        }
        .service-card:hover .service-img.base {
          transform: scale(1.06);
        }
        .service-img.hover {
          transform: scale(1.06);
          transition: opacity 0.7s ease;
        }
        .service-scrim {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(43,35,24,0) 40%, rgba(43,35,24,0.72) 100%);
        }
        .service-copy {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 12px;
          padding: 22px;
          color: var(--cream);
        }
        .service-copy h3 {
          font-size: 20px;
          color: var(--cream);
          font-weight: 400;
        }
        .service-copy p {
          margin-top: 6px;
          font-size: 13px;
          line-height: 1.5;
          color: rgba(247, 242, 232, 0.78);
          max-width: 200px;
        }
        .service-arrow {
          flex-shrink: 0;
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          border: 1px solid rgba(247, 242, 232, 0.5);
          font-size: 16px;
          transition: transform 0.4s ease, background 0.4s ease;
        }
        .service-arrow[data-hovered="true"] {
          transform: rotate(45deg);
          background: var(--cream);
          color: var(--ink);
        }
      `}</style>
    </motion.a>
  )
}

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <div className="services-head">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow">
              <LeafGlyph /> Our services
            </p>
            <h2>Each treatment is crafted to enhance your natural beauty</h2>
          </motion.div>
        </div>

        <ServicesMobilePromo />

        <div className="services-grid">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        .services {
          padding: clamp(60px, 10vw, 120px) 0 clamp(80px, 12vw, 140px);
          background: var(--cream);
        }
        .services-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 48px;
        }
        .services-head h2 {
          margin-top: 14px;
          font-size: clamp(28px, 4vw, 44px);
          font-weight: 350;
          max-width: 620px;
          line-height: 1.25;
        }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }
        @media (max-width: 980px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .services-grid {
            grid-template-columns: 1fr;
          }
          .service-card {
            aspect-ratio: 4 / 5;
          }
        }
      `}</style>
    </section>
  )
}
