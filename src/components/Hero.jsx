import React from 'react';

export default function Hero() {
  return (
    <header className="wrap hero">
      <span className="flake" style={{ top: 20, right: '8%', fontSize: 64 }} aria-hidden="true">❄</span>
      <span className="flake" style={{ bottom: 12, left: '44%', fontSize: 40, animationDirection: 'reverse' }} aria-hidden="true">❅</span>
      <div>
        <img className="photo" src="/portrait.jpg" alt="Portrait of Hirakjyoti Das" width="180" height="180" />
        <h1>Hi, I'm <span>Hirakjyoti Das</span></h1>
        <p className="mute">Computer Science &amp; Technology diploma student building web and mobile apps.</p>
        <div className="btns">
          <a className="btn main" href="#projects">See my projects</a>
          <a className="btn" href="#contact">Contact me</a>
        </div>
      </div>
      <div className="term" id="term" aria-label="Terminal introducing Hirakjyoti" />
    </header>
  );
}
