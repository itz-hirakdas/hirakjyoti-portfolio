import React from 'react';

const contacts = [
  { title: 'Email', label: 'developer.hirakjyoti@gmail.com', href: 'mailto:developer.hirakjyoti@gmail.com' },
  { title: 'WhatsApp', label: '+91 62942 37348', href: 'https://wa.me/916294237348' },
  { title: 'LinkedIn', label: 'linkedin.com/in/hirakjyotidasofficial', href: 'https://www.linkedin.com/in/hirakjyotidasofficial/' },
  { title: 'GitHub', label: 'github.com/itz-hirakdas', href: 'https://github.com/itz-hirakdas' },
];

export default function Contact() {
  return (
    <section id="contact">
      <h2>Contact</h2>
      <div className="grid">
        {contacts.map(item => (
          <div className="card" key={item.title}>
            <h3>{item.title}</h3>
            <p className="mute"><a href={item.href} target={item.href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer">{item.label}</a></p>
          </div>
        ))}
      </div>
    </section>
  );
}
