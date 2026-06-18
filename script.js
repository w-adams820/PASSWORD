const passwordInput = document.getElementById('passwordInput');
const strengthBar = document.getElementById('strengthBar');
const strengthLabel = document.getElementById('strengthLabel');
const feedbackText = document.getElementById('feedbackText');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const complexitySelect = document.getElementById('complexitySelect');
const lengthOpts = document.querySelectorAll('.length-opt');

let currentLength = 16;

const checklistItems = {
  length: document.querySelector('[data-check="length"]'),
  number: document.querySelector('[data-check="number"]'),
  symbol: document.querySelector('[data-check="symbol"]'),
  case: document.querySelector('[data-check="case"]')
};

/**
 * Logic for Length Selection Management
 */
lengthOpts.forEach(btn => {
  btn.addEventListener('click', () => {
    lengthOpts.forEach(b => {
      b.classList.remove('bg-accent', 'text-surface');
      b.classList.add('bg-surface-container-low', 'text-white');
    });
    btn.classList.add('bg-accent', 'text-surface');
    btn.classList.remove('bg-surface-container-low', 'text-white');
    currentLength = parseInt(btn.dataset.len, 10);
  });
});

/**
 * Smart Random Password Generator Engine
 * Enforces strict non-repeating parameters rules
 */
const generatePassword = () => {
  const charsetLower = "abcdefghijkmnopqrstuvwxyz";
  const charsetUpper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const charsetNumbers = "23456789";
  const charsetSymbols = "!@#$%^&*()-_=+";
  
  let pool = charsetLower + charsetUpper + charsetNumbers;
  if (complexitySelect.value === 'all') {
    pool += charsetSymbols;
  }

  let password = "";
  
  // Explicit non-repeating setup seed mapping
  if (complexitySelect.value === 'all') {
    password += charsetLower[Math.floor(Math.random() * charsetLower.length)];
    password += charsetUpper[Math.floor(Math.random() * charsetUpper.length)];
    password += charsetNumbers[Math.floor(Math.random() * charsetNumbers.length)];
    password += charsetSymbols[Math.floor(Math.random() * charsetSymbols.length)];
  } else {
    password += charsetLower[Math.floor(Math.random() * charsetLower.length)];
    password += charsetUpper[Math.floor(Math.random() * charsetUpper.length)];
    password += charsetNumbers[Math.floor(Math.random() * charsetNumbers.length)];
  }

  // Shuffle master arrays to increase entropy values
  let poolArr = pool.split('').sort(() => Math.random() - 0.5);

  // Fill up target length arrays securely
  for (let i = password.length; i < currentLength; i++) {
    for (let j = 0; j < poolArr.length; j++) {
      const char = poolArr[j];
      // STRICT UNIQUE EXCLUSION CHECK
      if (!password.includes(char)) {
        password += char;
        break;
      }
    }
  }

  // Final uniform distribution shuffle sequence execution
  password = password.split('').sort(() => Math.random() - 0.5).join('');

  passwordInput.value = password;
  checkStrength(password);
};

/**
 * Three-Domain Metric Live Analysis Check Loop
 */
const checkStrength = (val) => {
  if (!val) {
    updateUI(0, 'Waiting...', 'Strength Analysis', '#8C8C8C');
    Object.values(checklistItems).forEach(item => item.style.color = '#8C8C8C');
    return;
  }

  // Domain Criteria Flags Checkers
  const criteria = {
    length: val.length >= 8,
    number: /[0-9]/.test(val),
    symbol: /[^A-Za-z0-9]/.test(val),
    case: /[a-z]/.test(val) && /[A-Z]/.test(val)
  };

  let score = 0;
  let feedback = "Analysis";

  // Real-time parameter array flags matching loops
  Object.keys(criteria).forEach(key => {
    if (criteria[key]) {
      checklistItems[key].style.color = '#00f0ff';
      score++;
    } else {
      checklistItems[key].style.color = '#8C8C8C';
    }
  });

  // Structural dynamic response translation mappings
  if (!criteria.length) feedback = "Too Short";
  else if (!criteria.case) feedback = "Need Mixed Case";
  else if (!criteria.number) feedback = "Need Numbers";
  else if (!criteria.symbol) feedback = "Add Symbols";
  else feedback = "Perfect";

  // Target Domain Switcher Evaluation
  if (score <= 2) {
    updateUI(33, 'Weak', feedback, '#ef4444');
  } else if (score === 3) {
    updateUI(66, 'Medium', feedback, '#f97316');
  } else {
    updateUI(100, 'Strong', feedback, '#22c55e');
  }
};

const updateUI = (width, label, feedback, color) => {
  strengthBar.style.width = `${width}%`;
  strengthBar.style.backgroundColor = color;
  strengthLabel.innerText = label;
  strengthLabel.style.color = color;
  feedbackText.innerText = feedback;
};

// Global Functional Event Listeners
passwordInput.addEventListener('input', (e) => checkStrength(e.target.value));

generateBtn.addEventListener('click', () => {
  generatePassword();
  generateBtn.classList.add('scale-95');
  setTimeout(() => generateBtn.classList.remove('scale-95'), 100);
});

copyBtn.addEventListener('click', () => {
  if (!passwordInput.value) return;
  navigator.clipboard.writeText(passwordInput.value);
  
  const originalIcon = copyBtn.innerHTML;
  copyBtn.innerHTML = '<span class="text-[9px] font-bold text-accent">COPIED!</span>';
  setTimeout(() => {
    copyBtn.innerHTML = originalIcon;
  }, 1500);
});