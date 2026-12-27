import React from 'react';

const groups = {
  'Front end': ['HTML', 'CSS', 'JavaScript', 'React', 'Vite'],
  'Back end': ['Node.js', 'Express.js', 'REST APIs'],
  Databases: ['MongoDB', 'Mongoose', 'Supabase', 'PostgreSQL'],
  'Mobile apps': ['React Native', 'Flutter'],
  Languages: ['Python', 'C', 'JavaScript'],
  Tools: ['VS Code', 'Git', 'GitHub'],
};

export default function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <div className="grid">
        {Object.entries(groups).map(([name, skills]) => (
          <div className="card" key={name}>
            <h3>{name}</h3>
            <ul>{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
