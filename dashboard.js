// Dashboard page functionality
let currentUser = null;

document.addEventListener('DOMContentLoaded', () => {
  // Check if user is logged in
  const userString = localStorage.getItem('user');
  if (!userString) {
    window.location.href = 'login.html';
    return;
  }

  currentUser = JSON.parse(userString);
  
  // Display user greeting
  const userGreeting = document.getElementById('userGreeting');
  userGreeting.textContent = `Welcome back, ${currentUser.name}! 👋`;

  // Load matches on page load
  loadMatches();

  // Refresh button listener
  const refreshBtn = document.getElementById('refreshBtn');
  refreshBtn.addEventListener('click', loadMatches);
});

async function loadMatches() {
  const matchesContainer = document.getElementById('matchesContainer');
  const loadingSpinner = document.getElementById('loadingSpinner');
  const noMatches = document.getElementById('noMatches');

  // Show loading spinner
  matchesContainer.classList.add('hidden');
  noMatches.classList.add('hidden');
  loadingSpinner.classList.remove('hidden');

  try {
    const response = await fetch(`http://localhost:5000/api/match/findMatches/${currentUser.id}`);
    const data = await response.json();

    loadingSpinner.classList.add('hidden');

    if (data.success && data.matches.length > 0) {
      matchesContainer.innerHTML = '';

      data.matches.forEach(match => {
        const matchCard = createMatchCard(match);
        matchesContainer.appendChild(matchCard);
      });

      matchesContainer.classList.remove('hidden');
    } else {
      noMatches.classList.remove('hidden');
    }
  } catch (error) {
    console.error('Error loading matches:', error);
    loadingSpinner.classList.add('hidden');
    noMatches.textContent = 'Failed to load matches. Please try again.';
    noMatches.classList.remove('hidden');
  }
}

function createMatchCard(matchData) {
  const { user, score } = matchData;

  const card = document.createElement('div');
  card.className = 'match-card';

  // Calculate percentage
  const percentage = Math.round((score / 100) * 100);

  card.innerHTML = `
    <div class="match-card-header">
      <div class="match-card-avatar">👤</div>
      <div class="match-card-name">${escapeHtml(user.name)}</div>
      <div class="match-score">Match: ${score}%</div>
    </div>
    <div class="match-card-body">
      <div class="match-info">
        <div class="match-label">Relationship Type</div>
        <div class="match-value">${escapeHtml(user.relationshipType)}</div>
      </div>

      <div class="match-info">
        <div class="match-label">📍 Location</div>
        <div class="match-value">${escapeHtml(user.location)}</div>
      </div>

      <div class="match-info">
        <div class="match-label">💡 Interests</div>
        <div class="interests-tags">
          ${user.interests.map(interest => 
            `<span class="interest-tag">${escapeHtml(interest)}</span>`
          ).join('')}
        </div>
      </div>

      <div class="match-actions">
        <button class="btn btn-primary btn-small" onclick="startChat('${user.id}', '${escapeHtml(user.name)}')">
          💬 Chat
        </button>
        <button class="btn btn-secondary btn-small" onclick="viewProfile('${user.id}')">
          👁️ View
        </button>
      </div>
    </div>
  `;

  return card;
}

function startChat(partnerId, partnerName) {
  if (!currentUser) {
    alert('Please log in first');
    return;
  }

  // Store chat data in sessionStorage for the chat page
  sessionStorage.setItem('chatPartner', JSON.stringify({
    id: partnerId,
    name: partnerName
  }));

  window.location.href = 'chat.html';
}

function viewProfile(userId) {
  alert(`View full profile for user ID: ${userId}`);
  // Could be extended to show a modal with full profile details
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
