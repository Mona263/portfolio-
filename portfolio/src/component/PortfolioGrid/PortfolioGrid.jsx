import React from 'react'
import './PortfolioGrid.css'

const items = [
  { title: 'Web Design', color: '#6C63FF' },
  { title: 'Mobile Design', color: '#FF6584' },
  { title: 'Logo Design', color: '#20BFA9' },
  { title: 'Web App Development', color: '#FFB830' },
  { title: 'Mobile App Development', color: '#FF5D5D' },
  { title: 'PWA Development', color: '#2D9CDB' },
]

const PortfolioGrid = () => {
  return (
    <section className="portfolio">
      <div className="container">
        <h2 >Portfolio </h2>
        <div className="grid">
          {items.map((it, idx) => (
            <div className="card" key={idx} style={{ backgroundColor: it.color }}>
              <div className="card-inner">
                <h3>{it.title}</h3>
                <hr />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PortfolioGrid
