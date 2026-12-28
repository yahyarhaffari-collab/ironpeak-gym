// 1. Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

// 2. Class Schedule Data & Filter
const scheduleData = [
  { day: 'Monday', time: '07:00 AM', name: 'Power Strength', coach: 'Coach Alex', type: 'strength' },
  { day: 'Monday', time: '06:00 PM', name: 'Metabolic HIIT', coach: 'Coach Sara', type: 'hiit' },
  { day: 'Tuesday', time: '08:00 AM', name: 'Mobility & Recovery', coach: 'Coach Karim', type: 'yoga' },
  { day: 'Wednesday', time: '05:30 PM', name: 'Hypertrophy Upper', coach: 'Coach Alex', type: 'strength' },
  { day: 'Thursday', time: '07:00 PM', name: 'Cardio Burn', coach: 'Coach Sara', type: 'hiit' },
  { day: 'Friday', time: '06:00 PM', name: 'Deadlift Clinic', coach: 'Coach Alex', type: 'strength' },
  { day: 'Saturday', time: '10:00 AM', name: 'Weekend Warrior HIIT', coach: 'Coach Sara', type: 'hiit' },
];

const scheduleGrid = document.getElementById('scheduleGrid');
const filterButtons = document.querySelectorAll('.schedule-filter');

function renderSchedule(filter = 'all') {
  if (!scheduleGrid) return;
  const filtered = filter === 'all' ? scheduleData : scheduleData.filter(item => item.type === filter);
  scheduleGrid.innerHTML = filtered.map(item => `
    <div class="bg-zinc-900 border border-zinc-800 p-5 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-orange-500/50 transition">
      <div>
        <span class="text-xs font-bold uppercase tracking-wider text-orange-400">${item.day} • ${item.time}</span>
        <h4 class="text-lg font-bold text-white mt-1">${item.name}</h4>
        <p class="text-sm text-zinc-400">${item.coach}</p>
      </div>
      <button onclick="openModal('${item.name} Class')" class="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-orange-500 hover:text-zinc-950 text-sm font-semibold transition">
        Book Spot
      </button>
    </div>
  `).join('');
}

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('bg-orange-500', 'text-zinc-950'));
    filterButtons.forEach(b => b.classList.add('bg-zinc-900', 'text-zinc-300'));
    btn.classList.add('bg-orange-500', 'text-zinc-950');
    btn.classList.remove('bg-zinc-900', 'text-zinc-300');
    renderSchedule(btn.dataset.filter);
  });
});
renderSchedule('all');

// 3. BMI Calculator
const bmiForm = document.getElementById('bmiForm');
const bmiResult = document.getElementById('bmiResult');

if (bmiForm) {
  bmiForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const weight = parseFloat(document.getElementById('weightInput').value);
    const heightCm = parseFloat(document.getElementById('heightInput').value);
    if (!weight || !heightCm || heightCm <= 0) return;

    const heightM = heightCm / 100;
    const bmi = (weight / (heightM * heightM)).toFixed(1);
    let category = '';
    let advice = '';

    if (bmi < 18.5) {
      category = 'Underweight';
      advice = 'Recommended: Strength & Hypertrophy + Caloric Surplus.';
    } else if (bmi < 25) {
      category = 'Healthy Weight';
      advice = 'Recommended: Athletic Performance & Lean Muscle Building.';
    } else if (bmi < 30) {
      category = 'Overweight';
      advice = 'Recommended: HIIT Conditioning + Strength Training.';
    } else {
      category = 'Obese';
      advice = 'Recommended: 1-on-1 Coaching + Sustainable Fat Loss Plan.';
    }

    bmiResult.classList.remove('hidden');
    bmiResult.innerHTML = `
      <p class="text-sm text-zinc-400">Your BMI Score</p>
      <p class="text-4xl font-black text-orange-500 my-1">${bmi} <span class="text-lg text-white font-bold">(${category})</span></p>
      <p class="text-sm text-zinc-300 mt-2">${advice}</p>
    `;
  });
}

// 4. Monthly / Yearly Pricing Toggle
const billingToggle = document.getElementById('billingToggle');
const priceElements = document.querySelectorAll('[data-monthly]');

if (billingToggle) {
  billingToggle.addEventListener('change', () => {
    const isYearly = billingToggle.checked;
    priceElements.forEach(el => {
      el.textContent = isYearly ? el.dataset.yearly : el.dataset.monthly;
    });
  });
}

// 5. FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  item.querySelector('.faq-trigger').addEventListener('click', () => {
    item.classList.toggle('active');
  });
});

// 6. Modal Logic
const modal = document.getElementById('signupModal');
const modalTitle = document.getElementById('modalPlanTitle');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalForm = document.getElementById('modalForm');

function openModal(planName) {
  modalTitle.textContent = planName;
  modal.classList.add('show');
}

function closeModal() {
  modal.classList.remove('show');
}

if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
window.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

if (modalForm) {
  modalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('memberName').value;
    alert(`Welcome ${name}! Your request for ${modalTitle.textContent} has been received.`);
    modalForm.reset();
    closeModal();
  });
}