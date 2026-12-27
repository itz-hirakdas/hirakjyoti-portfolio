import React from 'react';

export default function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="grid">
        <article className="card">
          <span className="tag">Web platform · Android app</span>
          <h3>Gram Saathi</h3>
          <p className="mute">A student-developed digital services platform that helps rural residents in West Bengal reach local administration: apply for certificates, report issues and follow progress in one place.</p>
          <p className="mute">Online applications and complaint tracking, resident and admin dashboards, role-based access, government schemes and public notices.</p>
          <div className="btns">
            <a className="btn main" href="https://www.gram-saathi-wb.online/" target="_blank" rel="noopener noreferrer">Visit website</a>
          </div>
        </article>
        <article className="card">
          <h3>Music Distribution Platform</h3>
          <p className="mute">Building an artist and label management system for independent artists and record labels.</p>
          <p className="mute">Artist and label portals, an admin panel for review and approvals, release metadata (UPC, ISRC, copyright), and DDEX ERN-based delivery with tracking and takedowns.</p>
          <ul>
            {['React', 'Vite', 'Node.js', 'Express.js', 'Supabase', 'PostgreSQL', 'REST APIs', 'DDEX'].map(item => <li key={item}>{item}</li>)}
          </ul>
          <div className="btns"><span className="btn main coming-soon" aria-disabled="true">Coming Soon</span></div>
        </article>
      </div>
    </section>
  );
}
