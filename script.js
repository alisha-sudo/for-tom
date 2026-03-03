const messages = [
  { emoji: "🤗", text: "You just got a mega hug from your silly Alisha! Tom, you're literally the best human ever! 🌈✨" },
  { emoji: "💛", text: "Double hug combo! Tom × 2 = twice as awesome. Mathematically proven! 🧮" },
  { emoji: "🚀", text: "TRIPLE HUG! Tom, you are on a roll today. The universe is sending you good vibes! 🌙⭐" },
  { emoji: "🎊", text: "HUG NUMBER FOUR! At this point we're basically hug professionals. Team Tom forever! 🏆" },
  { emoji: "🔥", text: "FIVE HUGS! Tom you can't stop, won't stop. Absolute legend status achieved. 👑" }
];

let count = 0;
const colors = ['#FF6B9D','#FFE566','#C47AFF','#42C6FF','#5EE6A0','#FF8C42'];

const btn = document.getElementById('hugBtn');
const wrapper = document.getElementById('wrapper');
const box = document.getElementById('msgBox');
const countEl = document.getElementById('count');
const emojiEl = document.getElementById('bigEmoji');
const textEl = document.getElementById('msgText');

btn.addEventListener('click', sendHug);
wrapper.addEventListener('click', () => wrapper.classList.toggle('active'));

let audioCtx = null;

function sendHug() {
  count++;
  countEl.textContent = count;

  btn.classList.remove('bounce');
  void btn.offsetWidth;
  btn.classList.add('bounce');

  const idx = Math.min(count - 1, messages.length - 1);
  const msg = messages[idx];

  emojiEl.textContent = msg.emoji;
  textEl.textContent = msg.text;

  box.classList.remove('show');
  void box.offsetWidth;
  box.classList.add('show');

  spawnEffects();
  playPop();
}

function spawnEffects() {
  for (let i = 0; i < 25; i++) {
    setTimeout(spawnConfetti, i * 25);
  }

  for (let i = 0; i < 5; i++) {
    setTimeout(spawnHeart, i * 120);
  }
}

function spawnConfetti() {
  const el = document.createElement('div');
  el.className = 'particle';
  el.style.left = Math.random() * 100 + 'vw';
  el.style.background = colors[Math.floor(Math.random() * colors.length)];
  el.style.width = (8 + Math.random() * 10) + 'px';
  el.style.height = el.style.width;
  el.style.animationDuration = (1.5 + Math.random()) + 's';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

function spawnHeart() {
  const el = document.createElement('div');
  el.className = 'float-heart';
  const emojis = ['💛','🧡','💜','💙','💚','🤍','❤️'];
  el.textContent = emojis[Math.floor(Math.random() * emojis.length)];

  const rect = btn.getBoundingClientRect();
  el.style.left = (rect.left + rect.width / 2 - 15 + (Math.random() - 0.5) * 80) + 'px';
  el.style.top = rect.top + 'px';

  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2000);
}

function playPop() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }

  const notes = [523, 659, 784, 1047];

  notes.forEach((freq, i) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.type = 'sine';
    osc.frequency.value = freq;

    gain.gain.value = 0.15;
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);

    osc.start(audioCtx.currentTime + i * 0.08);
    osc.stop(audioCtx.currentTime + i * 0.08 + 0.3);
  });
}