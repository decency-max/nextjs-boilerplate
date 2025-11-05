// Simple static website using vanilla JavaScript, HTML, and CSS
document.body.style.margin = '0';
document.body.style.fontFamily = 'system-ui, sans-serif';
document.body.style.backgroundColor = '#f9fafb';
document.body.style.color = '#111827';

document.body.innerHTML = `
  <header style="background:#fff; box-shadow:0 1px 4px rgba(0,0,0,0.1); padding:1rem 2rem; display:flex; align-items:center; justify-content:space-between; position:sticky; top:0; z-index:50;">
    <h1 style="font-size:1.25rem; font-weight:700;">Zenji Studio</h1>
    <nav style="display:flex; gap:1rem;">
      <a href="#features" style="text-decoration:none; color:#4f46e5;">Features</a>
      <a href="#pricing" style="text-decoration:none; color:#4f46e5;">Pricing</a>
      <a href="#contact" style="text-decoration:none; color:#4f46e5;">Contact</a>
    </nav>
  </header>

  <section id="hero" style="padding:4rem 2rem; text-align:center;">
    <h2 style="font-size:2rem; font-weight:800;">Fast, Beautiful Websites</h2>
    <p style="max-width:600px; margin:1rem auto; color:#4b5563;">Simple, responsive design powered by JavaScript and pure CSS — perfect for startups or portfolios.</p>
    <button style="background:#4f46e5; color:white; border:none; padding:0.75rem 1.5rem; border-radius:0.5rem; font-weight:600; cursor:pointer;">Get Started</button>
  </section>

  <section id="features" style="padding:3rem 2rem; background:#fff;">
    <h3 style="font-size:1.5rem; font-weight:700; text-align:center;">Features</h3>
    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:1.5rem; max-width:900px; margin:2rem auto;">
      <div style="background:#f3f4f6; padding:1.5rem; border-radius:0.75rem;">
        <h4>Responsive</h4>
        <p>Works on any device.</p>
      </div>
      <div style="background:#f3f4f6; padding:1.5rem; border-radius:0.75rem;">
        <h4>Fast</h4>
        <p>Optimized and lightweight.</p>
      </div>
      <div style="background:#f3f4f6; padding:1.5rem; border-radius:0.75rem;">
        <h4>Customizable</h4>
        <p>Easy to edit and expand.</p>
      </div>
    </div>
  </section>

  <section id="contact" style="padding:3rem 2rem;">
    <h3 style="font-size:1.5rem; font-weight:700; text-align:center;">Contact Us</h3>
    <form id="contactForm" style="max-width:500px; margin:2rem auto; display:flex; flex-direction:column; gap:1rem;">
      <input type="text" id="name" placeholder="Your name" style="padding:0.75rem; border-radius:0.5rem; border:1px solid #d1d5db;" required />
      <input type="email" id="email" placeholder="Your email" style="padding:0.75rem; border-radius:0.5rem; border:1px solid #d1d5db;" required />
      <textarea id="message" placeholder="Message" rows="5" style="padding:0.75rem; border-radius:0.5rem; border:1px solid #d1d5db;"></textarea>
      <button type="submit" style="background:#4f46e5; color:white; border:none; padding:0.75rem; border-radius:0.5rem; font-weight:600; cursor:pointer;">Send Message</button>
    </form>
  </section>

  <footer style="text-align:center; padding:2rem; background:#fff; font-size:0.875rem; color:#6b7280;">
    © ${new Date().getFullYear()} Zenji Studio. All rights reserved.
  </footer>
`;

document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Message sent! Thank you for reaching out.');
  e.target.reset();
});