import React from 'react';
import '../styles/Skills.css';

function Skills() {
  const skills = ['JavaScript', 'React', 'CSS', 'HTML', 'Node.js'];

  return (
    <div className="skills">
      <h2>My Skills</h2>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}

export default Skills;