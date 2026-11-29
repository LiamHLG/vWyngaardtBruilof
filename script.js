// ---------- Countdown ----------
const weddingDate = new Date('2027-04-01T15:00:00+02:00'); // change to the real date/time

function updateCountdown() {
  const diff = weddingDate - new Date();

  if (diff <= 0) {
    document.getElementById('countdown').innerHTML = '<p>Today is the day!</p>';
    return;
  }

  document.getElementById('days').textContent    = Math.floor(diff / 86400000);
  document.getElementById('hours').textContent   = Math.floor((diff / 3600000) % 24);
  document.getElementById('minutes').textContent = Math.floor((diff / 60000) % 60);
  document.getElementById('seconds').textContent = Math.floor((diff / 1000) % 60);
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ---------- Mobile menu ----------
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');

toggle.addEventListener('click', () => links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => links.classList.remove('open'))
);

// ---------- RSVP (placeholder: no backend yet) ----------
document.getElementById('rsvp-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  console.log('RSVP submitted:', data);

  const msg = document.getElementById('rsvp-message');
  msg.textContent = data.attending === 'yes'
    ? `Thank you, ${data.name}! We can't wait to celebrate with you.`
    : `Thank you, ${data.name}. You'll be missed!`;

  e.target.reset();
});
