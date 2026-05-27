/* ===================================================
   Responsive Navbar – hamburger toggle
   =================================================== */
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close menu when a nav link is clicked (mobile UX)
navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }
});


/* ===================================================
   Login Form – validation & password toggle
   =================================================== */
const loginForm     = document.getElementById('loginForm');
const emailInput    = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError    = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const loginBtn      = document.getElementById('loginBtn');
const togglePwd     = document.getElementById('togglePassword');

// --- Password visibility toggle ---
togglePwd.addEventListener('click', () => {
  const isText = passwordInput.type === 'text';
  passwordInput.type = isText ? 'password' : 'text';
  togglePwd.textContent = isText ? '👁️' : '🙈';
  togglePwd.setAttribute('aria-label', isText ? 'Show password' : 'Hide password');
});

// --- Inline validation helpers ---
function validateEmail(value) {
  if (!value.trim()) return 'Email is required.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email address.';
  return '';
}

function validatePassword(value) {
  if (!value) return 'Password is required.';
  if (value.length < 6) return 'Password must be at least 6 characters.';
  return '';
}

function showError(input, errorEl, message) {
  errorEl.textContent = message;
  if (message) {
    input.classList.add('invalid');
  } else {
    input.classList.remove('invalid');
  }
}

// Live validation on blur
emailInput.addEventListener('blur', () => {
  showError(emailInput, emailError, validateEmail(emailInput.value));
});

passwordInput.addEventListener('blur', () => {
  showError(passwordInput, passwordError, validatePassword(passwordInput.value));
});

// Clear error on input
emailInput.addEventListener('input', () => {
  if (emailInput.classList.contains('invalid')) {
    showError(emailInput, emailError, validateEmail(emailInput.value));
  }
});

passwordInput.addEventListener('input', () => {
  if (passwordInput.classList.contains('invalid')) {
    showError(passwordInput, passwordError, validatePassword(passwordInput.value));
  }
});

// --- Form submit ---
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const emailMsg    = validateEmail(emailInput.value);
  const passwordMsg = validatePassword(passwordInput.value);

  showError(emailInput,    emailError,    emailMsg);
  showError(passwordInput, passwordError, passwordMsg);

  if (emailMsg || passwordMsg) return;

  // Simulate async login
  const btnText   = loginBtn.querySelector('.btn-text');
  const btnLoader = loginBtn.querySelector('.btn-loader');

  loginBtn.disabled    = true;
  btnText.textContent  = 'Signing in…';
  btnLoader.hidden     = false;

  await new Promise(r => setTimeout(r, 1800));

  btnText.textContent = '✅ Success!';
  btnLoader.hidden    = true;

  setTimeout(() => {
    btnText.textContent = 'Sign In';
    loginBtn.disabled   = false;
  }, 2000);
});
