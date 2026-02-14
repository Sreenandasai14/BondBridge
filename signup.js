// Signup page functionality
document.addEventListener('DOMContentLoaded', () => {
  const signupForm = document.getElementById('signupForm');
  const messageDiv = document.getElementById('message');

  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const location = document.getElementById('location').value.trim();
    const interestsInput = document.getElementById('interests').value.trim();
    const relationshipType = document.getElementById('relationshipType').value;

    // Validation
    if (!name || !email || !password || !location || !interestsInput || !relationshipType) {
      showMessage('Please fill in all fields', 'error');
      return;
    }

    if (password.length < 6) {
      showMessage('Password must be at least 6 characters', 'error');
      return;
    }

    if (!isValidEmail(email)) {
      showMessage('Please enter a valid email address', 'error');
      return;
    }

    // Convert interests string to array
    const interests = interestsInput.split(',').map(interest => interest.trim()).filter(i => i.length > 0);

    if (interests.length === 0) {
      showMessage('Please enter at least one interest', 'error');
      return;
    }

    try {
      // Show loading state
      signupForm.style.opacity = '0.6';
      signupForm.style.pointerEvents = 'none';

      const response = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          password,
          location,
          interests,
          relationshipType
        })
      });

      const data = await response.json();

      if (data.success) {
        showMessage('Signup successful! Redirecting to login...', 'success');
        setTimeout(() => {
          window.location.href = 'login.html';
        }, 1500);
      } else {
        showMessage(data.message || 'Signup failed', 'error');
        signupForm.style.opacity = '1';
        signupForm.style.pointerEvents = 'auto';
      }
    } catch (error) {
      console.error('Signup error:', error);
      showMessage('Connection error. Please check if server is running.', 'error');
      signupForm.style.opacity = '1';
      signupForm.style.pointerEvents = 'auto';
    }
  });

  function showMessage(message, type) {
    messageDiv.textContent = message;
    messageDiv.className = `message ${type}`;
    messageDiv.classList.remove('hidden');

    if (type === 'success') {
      setTimeout(() => {
        messageDiv.classList.add('hidden');
      }, 3000);
    }
  }

  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
});
