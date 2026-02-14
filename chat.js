// Chat page functionality
let currentUser = null;
let chatPartner = null;
let socket = null;
let activeConversations = [];

document.addEventListener('DOMContentLoaded', () => {
  // Check if user is logged in
  const userString = localStorage.getItem('user');
  if (!userString) {
    window.location.href = 'login.html';
    return;
  }

  currentUser = JSON.parse(userString);

  // Initialize Socket.IO
  initializeSocket();

  // Check if coming from dashboard with a partner pre-selected
  const chatPartnerString = sessionStorage.getItem('chatPartner');
  if (chatPartnerString) {
    chatPartner = JSON.parse(chatPartnerString);
    openConversation(chatPartner.id, chatPartner.name);
    sessionStorage.removeItem('chatPartner');
  }

  // Setup event listeners
  setupEventListeners();

  // Load conversations from localStorage
  loadConversations();
});

function initializeSocket() {
  // Connect to server with Socket.IO
  socket = io('http://localhost:5000', {
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: 5
  });

  socket.on('connect', () => {
    console.log('Connected to server');
    // User joins with their ID
    socket.emit('user-join', currentUser.id);
  });

  socket.on('disconnect', () => {
    console.log('Disconnected from server');
  });

  socket.on('receive-message', (data) => {
    displayMessage(data);
  });

  socket.on('user-joined', (data) => {
    console.log('User joined room:', data.userId);
  });

  socket.on('user-typing', (data) => {
    console.log('User typing:', data.userId);
  });

  socket.on('connect_error', (error) => {
    console.error('Connection error:', error);
  });
}

function setupEventListeners() {
  const chatForm = document.getElementById('chatForm');
  if (chatForm) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      sendMessage();
    });
  }

  const closeChat = document.getElementById('closeChat');
  if (closeChat) {
    closeChat.addEventListener('click', closeConversation);
  }
}

function openConversation(partnerId, partnerName) {
  chatPartner = {
    id: partnerId,
    name: partnerName
  };

  // Update UI
  const noChatSelected = document.getElementById('noChatSelected');
  const chatWindow = document.getElementById('chatWindow');
  const conversationsList = document.getElementById('conversationsList');

  noChatSelected.classList.add('hidden');
  chatWindow.classList.remove('hidden');

  // Update chat header
  document.getElementById('chatPartnerName').textContent = partnerName;

  // Clear messages
  const messagesContainer = document.getElementById('messagesContainer');
  messagesContainer.innerHTML = '';

  // Load or create conversation
  const roomId = [currentUser.id, partnerId].sort().join('_');
  socket.emit('join-room', { userId: currentUser.id, partnerId });

  // Update active conversation in sidebar
  const conversationItems = document.querySelectorAll('.conversation-item');
  conversationItems.forEach(item => {
    item.classList.remove('active');
  });

  const activeItem = document.querySelector(`[data-partner-id="${partnerId}"]`);
  if (activeItem) {
    activeItem.classList.add('active');
  }

  // Load messages from localStorage
  loadConversationMessages(roomId);
}

function closeConversation() {
  const noChatSelected = document.getElementById('noChatSelected');
  const chatWindow = document.getElementById('chatWindow');

  if (chatPartner) {
    socket.emit('leave-room', {
      userId: currentUser.id,
      partnerId: chatPartner.id
    });
  }

  chatWindow.classList.add('hidden');
  noChatSelected.classList.remove('hidden');
  chatPartner = null;
}

function sendMessage() {
  const messageInput = document.getElementById('messageInput');
  const message = messageInput.value.trim();

  if (!message || !chatPartner) return;

  const timestamp = new Date().toLocaleTimeString();
  const messageData = {
    userId: currentUser.id,
    partnerId: chatPartner.id,
    message,
    timestamp,
    senderName: currentUser.name
  };

  // Send via Socket.IO
  socket.emit('send-message', messageData);

  // Display message locally
  displayMessage({
    sender: currentUser.id,
    message,
    timestamp,
    senderName: 'You'
  });

  // Save to localStorage
  saveMessage(messageData);

  // Clear input
  messageInput.value = '';
  messageInput.focus();
}

function displayMessage(data) {
  const messagesContainer = document.getElementById('messagesContainer');
  const isOwn = data.sender === currentUser.id;

  const messageItem = document.createElement('div');
  messageItem.className = `message-item ${isOwn ? 'sent' : 'received'}`;

  messageItem.innerHTML = `
    <div class="message-avatar">${data.senderName ? data.senderName.charAt(0).toUpperCase() : '👤'}</div>
    <div class="message-content">
      <div class="message-sender">${escapeHtml(data.senderName)}</div>
      <div class="message-bubble">${escapeHtml(data.message)}</div>
      <div class="message-time">${data.timestamp}</div>
    </div>
  `;

  messagesContainer.appendChild(messageItem);

  // Auto scroll to bottom
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function loadConversations() {
  const conversationsList = document.getElementById('conversationsList');
  const noConversations = document.getElementById('noConversations');

  const savedConversations = localStorage.getItem('conversations');
  if (savedConversations) {
    activeConversations = JSON.parse(savedConversations);
  }

  if (activeConversations.length === 0) {
    conversationsList.classList.add('hidden');
    noConversations.classList.remove('hidden');
    return;
  }

  conversationsList.classList.remove('hidden');
  noConversations.classList.add('hidden');
  conversationsList.innerHTML = '';

  activeConversations.forEach(conv => {
    const item = document.createElement('div');
    item.className = 'conversation-item';
    item.setAttribute('data-partner-id', conv.id);
    item.innerHTML = `
      <div class="conversation-name">${escapeHtml(conv.name)}</div>
      <div class="conversation-preview">${escapeHtml(conv.lastMessage || 'No messages yet')}</div>
    `;
    item.addEventListener('click', () => openConversation(conv.id, conv.name));
    conversationsList.appendChild(item);
  });
}

function addConversation(partnerId, partnerName) {
  const existingConv = activeConversations.find(c => c.id === partnerId);

  if (!existingConv) {
    activeConversations.push({
      id: partnerId,
      name: partnerName,
      lastMessage: ''
    });
    localStorage.setItem('conversations', JSON.stringify(activeConversations));
    loadConversations();
  }
}

function saveMessage(messageData) {
  const roomId = [messageData.userId, messageData.partnerId].sort().join('_');
  let messages = JSON.parse(localStorage.getItem(`messages_${roomId}`) || '[]');

  messages.push({
    sender: messageData.userId,
    message: messageData.message,
    timestamp: messageData.timestamp,
    senderName: messageData.senderName
  });

  localStorage.setItem(`messages_${roomId}`, JSON.stringify(messages));

  // Update conversation with last message
  const convIndex = activeConversations.findIndex(c => c.id === messageData.partnerId);
  if (convIndex !== -1) {
    activeConversations[convIndex].lastMessage = messageData.message.substring(0, 50);
    localStorage.setItem('conversations', JSON.stringify(activeConversations));
  } else {
    addConversation(messageData.partnerId, chatPartner ? chatPartner.name : 'Unknown');
  }
}

function loadConversationMessages(roomId) {
  const savedMessages = localStorage.getItem(`messages_${roomId}`);
  if (!savedMessages) return;

  const messages = JSON.parse(savedMessages);
  const messagesContainer = document.getElementById('messagesContainer');

  messages.forEach(msg => {
    displayMessage({
      sender: msg.sender,
      message: msg.message,
      timestamp: msg.timestamp,
      senderName: msg.senderName
    });
  });
}

function logout() {
  if (confirm('Are you sure you want to logout?')) {
    if (socket) {
      socket.disconnect();
    }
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
