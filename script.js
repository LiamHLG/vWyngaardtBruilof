
const RSVP_URL = 'https://script.google.com/macros/s/AKfycbyMTrW27l1o4gP6zSKRD2SV4LFkl-9f1OT8qjxcTpzCGNQQJx3UKbelXDoypxke0nljIA/exec';

// Quiz questions: "answer" is the position of the correct option, counting from 0
const quizQuestions = [
  {
    q: 'Waar het Steven en Kyla ontmoet?',
    options: ['By die kerk', 'Nuwe Hoop Skool', "By 'n partytjie", "Op 'n dating app"],
    answer: 1
  },
  {
    q: 'Wie het hulle aan mekaar voorgestel?',
    options: ["Kyla se ma", "Steven se broer", "'n Kollega", "'n Vriend van varsity"],
    answer: 2
  },
  {
    q: 'Waarvandaan het Kyla teruggekom toe Steven vir haar gewag het?',
    options: ["Die gym", "'n Naelafspraak", "Die winkels", "Werk"],
    answer: 1
  },
  {
    q: 'Wat het hulle saam gekyk na hul eerste uitnodiging?',
    options: ["'n Fliek", 'Krieket', 'Netflix', 'Rugby'], 
    answer: 3
  },
  {
    q: 'Wie het eerste "Ek is lief vir jou" gesê?',   
    options: ['Steven', 'Kyla'],
    answer: 0
  },
  {
    q: 'Wie het vir Kyla eerste gevra om saam met hulle rugby te gaan kyk na hulle eerste date?',   
    options: ['Steven', 'Steven se pa','Werner'],
    answer: 1
  },
  {
    q: 'Wie het eerste verlief geraak?',   
    options: ['Steven', 'Kyla','Albei se asem was gelyk weg geslaap'],
    answer: 2
  },
  {
    q: 'Hoe lank is Kyla en Steven saam?', 
    options: ['4 Jaar', '2 Maande','N ewigheid'],
    answer: 0
  },
  {
    q: 'Wat is hulle gunsteling ding om saam te doen?', 
    options: ['Hiking', 'Sushi date','MMA sparing'],
    answer: 1
  },
  {
    q: 'Meer waarskynlik om te verdwaal?', 
    options: ['Steven', 'Kyla'],
    answer: 1
  },
  {
    q: 'Wie is meer romanties?', 
    options: ['Steven', 'Kyla'],
    answer: 0
  }
];


// ===================================================
//  COUNTDOWN (only on pages that have it)
// ===================================================
const countdownEl = document.getElementById('countdown');

if (countdownEl) {
  const weddingDate = new Date('2027-04-01T13:30:00+02:00');

  function updateCountdown() {
    const diff = weddingDate - new Date();

    if (diff <= 0) {
      countdownEl.innerHTML = '<p>Vandag is die dag!</p>';
      return;
    }

    document.getElementById('days').textContent    = Math.floor(diff / 86400000);
    document.getElementById('hours').textContent   = Math.floor((diff / 3600000) % 24);
    document.getElementById('minutes').textContent = Math.floor((diff / 60000) % 60);
    document.getElementById('seconds').textContent = Math.floor((diff / 1000) % 60);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}


// ===================================================
//  MOBILE MENU
// ===================================================
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');

if (toggle && links) {
  toggle.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => links.classList.remove('open'))
  );
}


// ===================================================
//  QUIZ (only on pages that have it)
// ===================================================
const quizEl = document.getElementById('quiz');

if (quizEl) {
  let current = 0;
  let score = 0;

  function showQuestion() {
    const item = quizQuestions[current];

    quizEl.innerHTML = `
      <p class="quiz-progress">Vraag ${current + 1} van ${quizQuestions.length}</p> 
      <h3 class="quiz-question">${item.q}</h3>
      <div class="quiz-options">
        ${item.options.map((opt, i) =>
          `<button class="quiz-option" data-index="${i}">${opt}</button>`
        ).join('')}
      </div>
    `;

    quizEl.querySelectorAll('.quiz-option').forEach(btn =>
      btn.addEventListener('click', () => checkAnswer(btn, item))
    );
  }

  function checkAnswer(btn, item) {
    const chosen = Number(btn.dataset.index);
    const buttons = quizEl.querySelectorAll('.quiz-option');

    buttons.forEach(b => b.disabled = true);
    buttons[item.answer].classList.add('correct');

    if (chosen === item.answer) {
      score++;
    } else {
      btn.classList.add('wrong');
    }

    setTimeout(() => {
      current++;
      current < quizQuestions.length ? showQuestion() : showResult();
    }, 1200);
  }

  function showResult() {
    const total = quizQuestions.length;
    let message;

    if (score === total)          message = 'Perfek! Jy ken ons regtig goed.';
    else if (score >= total / 2)  message = 'Nie sleg nie! Jy ken ons redelik goed.';
    else                          message = 'Oeps! Ons sal mekaar beter moet leer ken by die troue.';

    quizEl.innerHTML = `
      <h3 class="quiz-question">Jy het ${score} uit ${total} reg!</h3>
      <p>${message}</p>
      <button class="btn" id="quiz-restart">Probeer weer</button>
    `;

    document.getElementById('quiz-restart').addEventListener('click', () => {
      current = 0;
      score = 0;
      showQuestion();
    });
  }

  showQuestion();
}


// ===================================================
//  RSVP (only on pages that have it)
// ===================================================
const rsvpForm = document.getElementById('rsvp-form');

if (rsvpForm) {
  const attendingSelect = rsvpForm.querySelector('[name="attending"]');
  const guestsSelect    = rsvpForm.querySelector('[name="guests"]');
  const submitBtn       = rsvpForm.querySelector('button[type="submit"]');
  const msg             = document.getElementById('rsvp-message');

  // Grey out the guest count when "no" is selected
  function updateGuests() {
    if (guestsSelect) guestsSelect.disabled = attendingSelect.value === 'no';
  }
  attendingSelect.addEventListener('change', updateGuests);

  rsvpForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(rsvpForm));
    if (data.attending === 'no') data.guests = '0';   // disabled fields aren't sent

    if (!RSVP_URL.startsWith('https://')) {
      console.warn('RSVP_URL is not set yet. Data:', data);
      msg.textContent = 'RSVP is nog nie gekoppel nie.';
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Stuur...';

    try {
      await fetch(RSVP_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams(data)
      });

      msg.textContent = data.attending === 'yes'
        ? `Dankie, ${data.name}! Ons sien uit daarna om saam met jou te vier.`
        : `Dankie, ${data.name}. Ons gaan jou mis!`;

      rsvpForm.reset();
      updateGuests();
    } catch (err) {
      console.error(err);
      msg.textContent = 'Iets het verkeerd gegaan. Probeer asseblief weer.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Stuur RSVP';
    }
  });
}
