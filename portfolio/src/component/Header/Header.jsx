import React from 'react'
import './Header.css'
import hero from '../../assets/hero.jpg';

const Header = () => {
  return (
    <header className="hero" style={{ backgroundImage: `url(${hero})` }}>
      <div className="hero-inner">
        <h1>Katie Reed</h1>
        <p>Web Developer & Designer</p>
        <button className="btn">Contact Me</button>
      </div>
    </header>
  )
}

export default Header
