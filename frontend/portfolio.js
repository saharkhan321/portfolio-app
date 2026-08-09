// script.js

const contactForm = document.getElementById('contactForm');
const statusMsg = document.getElementById('statusMsg');
const sendBtn = document.getElementById('sendBtn');

// Auto-detect local vs deployed backend (same trick as your to-do app)
const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

const API_URL = isLocal
  ? 'http://localhost:3000/messages'
  : 'https://portfolio-app-production-4f42.up.railway.app/massages'; // update this after deploying

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault(); // stop the page from refreshing on submit

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) return;

  sendBtn.disabled = true;
  sendBtn.textContent = 'Sending...';
  statusMsg.textContent = '';
  statusMsg.style.color = '#ccc';

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message })
    });

    if (!res.ok) throw new Error('Failed to send message');

    statusMsg.textContent = '✅ Message sent! Thank you for reaching out.';
    statusMsg.style.color = '#4caf50';
    contactForm.reset();
  } catch (err) {
    statusMsg.textContent = '⚠️ Could not send message. Is the server running?';
    statusMsg.style.color = '#ff6b6b';
    console.error('Contact form error:', err);
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = 'Send Message';
  }
});