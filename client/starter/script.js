const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');
const sessionSelect = document.getElementById('session-select');
const newChatButton = document.getElementById('new-chat-button');

const API_URL = 'http://localhost:3000/api/chat';
const SESSIONS_KEY = 'nord-ai-chat-sessions-v1';
const CURRENT_SESSION_KEY = 'nord-ai-current-session-id-v1';

let sessions = loadSessions();
let currentSessionId = loadCurrentSessionId();

if (!sessions.length) {
  const session = createSession();
  sessions = [session];
  currentSessionId = session.id;
  saveSessions();
}

if (!sessions.some((session) => session.id === currentSessionId)) {
  currentSessionId = sessions[0].id;
  saveCurrentSessionId();
}

renderSessionOptions();
renderMessages();

form.addEventListener('submit', async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  addMessage('user', userMessage);
  input.value = '';
  setLoading(true);

  const pendingMessage = appendMessage('model', 'Nord AI is thinking...', true);

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        conversation: getCurrentSession().messages,
      }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.error || 'Unable to get a response from Nord AI.');
    }

    const botMessage = data.output || 'Nord AI did not return a response.';
    pendingMessage.remove();
    addMessage('model', botMessage);
  } catch (error) {
    pendingMessage.remove();
    addMessage('model', error.message);
  } finally {
    setLoading(false);
  }
});

sessionSelect.addEventListener('change', function () {
  currentSessionId = sessionSelect.value;
  saveCurrentSessionId();
  renderMessages();
});

newChatButton.addEventListener('click', function () {
  const session = createSession();
  sessions.unshift(session);
  currentSessionId = session.id;
  saveSessions();
  renderSessionOptions();
  renderMessages();
  input.focus();
});

function addMessage(role, text) {
  const session = getCurrentSession();

  session.messages.push({
    role,
    text,
    createdAt: new Date().toISOString(),
  });

  if (role === 'user' && session.messages.filter((message) => message.role === 'user').length === 1) {
    session.title = createTitle(text);
  }

  session.updatedAt = new Date().toISOString();
  sortSessions();
  saveSessions();
  renderSessionOptions();
  renderMessages();
}

function appendMessage(role, text, isPending = false) {
  const msg = document.createElement('div');
  msg.classList.add('message', role === 'user' ? 'user' : 'bot');
  if (isPending) {
    msg.classList.add('pending');
  }
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg;
}

function renderMessages() {
  chatBox.innerHTML = '';

  const messages = getCurrentSession().messages;

  if (!messages.length) {
    const emptyState = document.createElement('p');
    emptyState.className = 'empty-state';
    emptyState.textContent = 'Start a new interior consultation.';
    chatBox.appendChild(emptyState);
    return;
  }

  messages.forEach((message) => appendMessage(message.role, message.text));
}

function renderSessionOptions() {
  sessionSelect.innerHTML = '';

  sessions.forEach((session) => {
    const option = document.createElement('option');
    option.value = session.id;
    option.textContent = session.title;
    option.selected = session.id === currentSessionId;
    sessionSelect.appendChild(option);
  });
}

function createSession() {
  const now = new Date().toISOString();

  return {
    id: createSessionId(),
    title: 'New consultation',
    messages: [],
    createdAt: now,
    updatedAt: now,
  };
}

function createSessionId() {
  if (globalThis.crypto && typeof globalThis.crypto.randomUUID === 'function') {
    return globalThis.crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function createTitle(text) {
  return text.length > 36 ? `${text.slice(0, 33)}...` : text;
}

function getCurrentSession() {
  return sessions.find((session) => session.id === currentSessionId);
}

function loadSessions() {
  try {
    const storedSessions = JSON.parse(localStorage.getItem(SESSIONS_KEY));
    return Array.isArray(storedSessions) ? storedSessions : [];
  } catch {
    return [];
  }
}

function loadCurrentSessionId() {
  return localStorage.getItem(CURRENT_SESSION_KEY);
}

function saveSessions() {
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
  saveCurrentSessionId();
}

function saveCurrentSessionId() {
  localStorage.setItem(CURRENT_SESSION_KEY, currentSessionId);
}

function sortSessions() {
  sessions.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
}

function setLoading(isLoading) {
  input.disabled = isLoading;
  form.querySelector('button').disabled = isLoading;
}
