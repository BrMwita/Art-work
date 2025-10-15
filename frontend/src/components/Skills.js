// frontend/src/components/Skills.js
import React from 'react';

const Skills = () => {
  const skills = [
    { name: 'Digital Painting', level: 95 },
    { name: '3D Modeling', level: 85 },
    { name: 'UI/UX Design', level: 90 },
    { name: 'Motion Graphics', level: 80 },
    { name: 'Concept Art', level: 95 }
  ];

  return (
    <section id="skills" className="cyber-skills">
      <div className="container">
        <h2 className="section-title">
          <span className="cyber-glitch" data-text="SKILLS_MATRIX">SKILLS_MATRIX</span>
        </h2>
        
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-item">
              <div className="skill-header">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-percent">{skill.level}%</span>
              </div>
              <div className="cyber-progress">
                <div 
                  className="cyber-progress-fill" 
                  style={{ width: `${skill.level}%` }}
                ></div>
                <div className="cyber-progress-glow"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;