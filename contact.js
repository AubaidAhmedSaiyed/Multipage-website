const form = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const successMsg = document.getElementById('form-success');

function validate() {
  let valid = true;

  const name = document.getElementById('name');
  const nameErr = document.getElementById('name-error');
  if (!name.value.trim()) {
    nameErr.textContent = 'Please enter your name.';
    name.classList.add('error');
    valid = false;
  } else {
    nameErr.textContent = '';
    name.classList.remove('error');
  }

  const email = document.getElementById('email');
  const emailErr = document.getElementById('email-error');
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.value.trim() || !emailRe.test(email.value)) {
    emailErr.textContent = 'Please enter a valid email address.';
    email.classList.add('error');
    valid = false;
  } else {
    emailErr.textContent = '';
    email.classList.remove('error');
  }

  const msg = document.getElementById('message');
  const msgErr = document.getElementById('message-error');
  if (!msg.value.trim() || msg.value.trim().length < 20) {
    msgErr.textContent = 'Please describe your project (at least 20 characters).';
    msg.classList.add('error');
    valid = false;
  } else {
    msgErr.textContent = '';
    msg.classList.remove('error');
  }

  return valid;
}

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) return;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    setTimeout(() => {
      form.style.display = 'none';
      successMsg.classList.remove('hidden');
    }, 800);
  });

  form.querySelectorAll('input, textarea').forEach(el => {
    el.addEventListener('input', () => {
      el.classList.remove('error');
      const errEl = document.getElementById(el.id + '-error');
      if (errEl) errEl.textContent = '';
    });
  });
}