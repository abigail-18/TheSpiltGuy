// app.js – Core interaction logic for THESPLITGUY

// Grab DOM elements
const totalInput = document.getElementById('total-amount');
const itemDescInput = document.getElementById('item-desc');
const peopleCountSpan = document.getElementById('people-count');
const decrementBtn = document.getElementById('decrement');
const incrementBtn = document.getElementById('increment');
const perPersonAmt = document.getElementById('per-person-amount');
const roundedHelper = document.getElementById('rounded-helper');
const shareBtn = document.getElementById('share-whatsapp');
const toast = document.getElementById('toast');
const chips = document.querySelectorAll('.chip');

let peopleCount = 2;

function updatePerPerson() {
  const total = parseFloat(totalInput.value) || 0;
  const per = peopleCount ? total / peopleCount : 0;
  perPersonAmt.textContent = `₹${per.toFixed(2)}`;
  const rounded = Math.round(per);
  if (roundedHelper) {
    roundedHelper.textContent = `(Rounded: ₹${rounded})`;
  }
}

// Counter controls
function setPeople(count) {
  peopleCount = Math.max(1, count);
  peopleCountSpan.textContent = peopleCount;
  updatePerPerson();
}

decrementBtn.addEventListener('click', () => setPeople(peopleCount - 1));
incrementBtn.addEventListener('click', () => setPeople(peopleCount + 1));

// Recalculate on input changes
[totalInput, itemDescInput].forEach(el => {
  el.addEventListener('input', updatePerPerson);
});

// Chip shortcuts
chips.forEach(chip => {
  chip.addEventListener('click', () => {
    const val = chip.getAttribute('data-value');
    if (val) {
      itemDescInput.value = val;
      itemDescInput.dispatchEvent(new Event('input'));
    }
  });
});

// Toast helper
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// Share button – copy formatted message to clipboard and open WhatsApp
shareBtn.addEventListener('click', async () => {
  const total = parseFloat(totalInput.value) || 0;
  const item = itemDescInput.value.trim() || '—';
  const per = peopleCount ? total / peopleCount : 0;
  const msg = `💥 THESPLITGUY BILL SPLIT 💥\n------------------------------\n📌 Item: ${item}\n💰 Total Bill: ₹${total.toFixed(2)}\n👥 Total People: ${peopleCount}\n------------------------------\n👉 Each Person Pays: ₹${per.toFixed(2)}\n------------------------------\nPaid via UPI! Split made easy by THESPLITGUY 😎`;
  try {
    await navigator.clipboard.writeText(msg);
    showToast('Copied to Clipboard! Paste in your group chat 🚀');
    // Open WhatsApp Web with prefilled text (works on mobile/desktop)
    const waUrl = `https://wa.me/?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, '_blank');
  } catch (e) {
    console.error('Clipboard write failed', e);
    showToast('Failed to copy. Please copy manually.');
  }
});

// Initial calculation
updatePerPerson();

// Background floating neon food icons animation (canvas)
const canvas = document.getElementById('bg-canvas');
if (canvas && canvas.getContext) {
  const ctx = canvas.getContext('2d');
  const icons = ['🌯','🍕','🥟','🚕','🛠️'];
  const particles = [];
  const maxParticles = 30;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function createParticle() {
    const size = Math.random() * 24 + 12;
    return {
      x: Math.random() * canvas.width,
      y: canvas.height + size,
      speedY: -(Math.random() * 0.5 + 0.2),
      size,
      icon: icons[Math.floor(Math.random()*icons.length)],
      opacity: Math.random()*0.5 + 0.2,
    };
  }

  function animate() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    if (particles.length < maxParticles) particles.push(createParticle());
    particles.forEach(p => {
      ctx.globalAlpha = p.opacity;
      ctx.font = `${p.size}px serif`;
      ctx.fillText(p.icon, p.x, p.y);
      p.y += p.speedY;
    });
    // Remove off‑screen particles
    for (let i = particles.length-1; i >= 0; i--) {
      if (particles[i].y < -50) particles.splice(i,1);
    }
    requestAnimationFrame(animate);
  }
  animate();
}
