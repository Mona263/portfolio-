import React from 'react'
import './Skills.css'

const skillNames = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Photoshop",
  "Node.js",
  "Bootstrap",
  "Figma",
  
]

const Skills = () => {
  return (
    <section className="skills">
      <div className="container">
        {}
        <h2>Skills</h2>
        <p className="lead">Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium,magni minus alias reprehenderit. Ex qui sed sequi, porro sapiente doloremque aperiam! Soluta magnam error earum id alias. Iure repudiandae, quibusdam placeat ducimus alias ab, eum laudantium cum, sequi officia itaque? Est laudantium in expedita nihil eos repellendus maiores saepe debitis laboriosam iure?</p>

        {}
        <div className="skills-row">
          {}
          <div className="skills-left">
            <h3>MY FOCUS</h3>
            <hr />
            <ul>
              <li>UI/UX Design</li>
              <li>Responsive Design</li>
              <li>Web Design</li>
              <li>Mobile App Design</li>
            </ul>
          </div>

          {}
          <div className="skills-right">
            {skillNames.map((name, i) => (
              <div key={i} className="skill-box">
                <div className="skill-label">{name}</div>
                <div className="skill-empty"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
