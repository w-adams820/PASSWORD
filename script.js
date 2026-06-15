const passwordInput = document.getElementById('passwordInput');
const strengthBar = document.getElementById('strengthBar');
const strengthLabel = document.getElementById('strengthLabel');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');

const checklistItems = {
  length: document.querySelector('[data-check="length"]'),
  number: document.querySelector('[data-check="number"]'),
  symbol: document.querySelector('[data-check="symbol"]'),
  case: document.querySelector('[data-check="case"]')
};

/**
 * Password Generator Logic
 * Requirements: Easy to remember, unique characters, symbols, numbers.
 */
const generatePassword = () => {
  const adjectives = ['Swift', 'Neon', 'Dark', 'Cold', 'Zen', 'Bold', 'Vast', 'Iron'];
  const nouns = ['Hawk', 'Code', 'Gate', 'Void', 'Star', 'Grid', 'Peak', 'Byte'];
  
  let password = '';
  
  // Select random unique parts
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  
  // Build base
  password = adj + noun;
  
  // Ensure all characters are unique in the final result
  // We'll append unique random chars/numbers/symbols until we hit a good length
  const charset = "23456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ!@#$%^&*";
  
  while (password.length < 12) {
    const char = charset.charAt(Math.floor(Math.random() * charset.length));
    // Strict Rule: No repeating characters
    if (!password.includes(char)) {
      password += char;
    }
  }

  passwordInput.value = password;
  checkStrength(password);
};

/**
 * Strength Checker Logic
 */
const checkStrength = (val) => {
  let score = 0;
  if (!val) {
    updateUI(0, 'Waiting...', '#8C8C8C');
    Object.values(checklistItems).forEach(item => item.style.color = '#8C8C8C');
    return;
  }

  // Check Criteria
  const criteria = {
    length: val.length >= 8,
    number: /[0-9]/.test(val),
    symbol: /[^A-Za-z0-9]/.test(val),
    case: /[a-z]/.test(val) && /[A-Z]/.test(val)
  };

  // Update Checklist Colors
  Object.keys(criteria).forEach(key => {
    checklistItems[key].style.color = criteria[key] ? '#00f0ff' : '#8C8C8C';
    if (criteria[key]) score++;
  });

  // Map score to UI
  if (score <= 1) {
    updateUI(25, 'Weak', '#ef4444'); // Red
  } else if (score <= 3) {
    updateUI(60, 'Medium', '#f97316'); // Orange
  } else {
    updateUI(100, 'Strong', '#22c55e'); // Green
  }
};

const updateUI = (width, text, color) => {
  strengthBar.style.width = `${width}%`;
  strengthBar.style.backgroundColor = color;
  strengthLabel.innerText = text;
  strengthLabel.style.color = color;
};

// Event Listeners
passwordInput.addEventListener('input', (e) => checkStrength(e.target.value));

generateBtn.addEventListener('click', () => {
  generatePassword();
  // Visual feedback
  generateBtn.classList.add('scale-95');
  setTimeout(() => generateBtn.classList.remove('scale-95'), 100);
});

copyBtn.addEventListener('click', () => {
  if (!passwordInput.value) return;
  navigator.clipboard.writeText(passwordInput.value);
  
  // Simple visual feedback for copy
  const originalIcon = copyBtn.innerHTML;
  copyBtn.innerHTML = '<span class="text-[10px] font-bold">COPIED!</span>';
  setTimeout(() => {
    copyBtn.innerHTML = originalIcon;
  }, 1500);
});