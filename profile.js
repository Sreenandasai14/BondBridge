// Profile page functionality
let currentUser = null;

document.addEventListener('DOMContentLoaded', () => {
  // Check if user is logged in
  const userString = localStorage.getItem('user');
  if (!userString) {
    window.location.href = 'login.html';
    return;
  }

  currentUser = JSON.parse(userString);

  // Load and display profile
  loadProfile();
});

async function loadProfile() {
  try {
    const response = await fetch(`http://localhost:5000/api/auth/profile/${currentUser.id}`);
    const data = await response.json();

    if (data.success) {
      displayProfile(data.user);
    } else {
      displayProfile(currentUser);
    }
  } catch (error) {
    console.error('Error loading profile:', error);
    // Use cached user data if API fails
    displayProfile(currentUser);
  }
}

function displayProfile(user) {
  // Set basic info
  document.getElementById('profileName').textContent = user.name;
  document.getElementById('profileEmail').textContent = user.email;
  document.getElementById('profileLocation').textContent = user.location;
  document.getElementById('profileRelationship').textContent = user.relationshipType;
  document.getElementById('profileType').textContent = user.relationshipType;

  // Set interests
  const interestsContainer = document.getElementById('profileInterests');
  interestsContainer.innerHTML = '';
  if (user.interests && Array.isArray(user.interests)) {
    user.interests.forEach(interest => {
      const badge = document.createElement('span');
      badge.className = 'interest-badge';
      badge.textContent = interest;
      interestsContainer.appendChild(badge);
    });
  }

  // Set join date
  if (user.createdAt) {
    const date = new Date(user.createdAt);
    document.getElementById('profileDate').textContent = date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}

function logout() {
  if (confirm('Are you sure you want to logout?')) {
    localStorage.removeItem('user');
    localStorage.removeItem('rememberMe');
    window.location.href = 'login.html';
  }
}

// Helper function to escape HTML special characters
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}
