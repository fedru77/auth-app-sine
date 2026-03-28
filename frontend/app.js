const API_BASE = `${window.location.origin}/api`;

const tabs = document.querySelectorAll('.tab');
const forms = document.querySelectorAll('.form');
const message = document.getElementById('message');
const authSection = document.getElementById('auth-section');
const profileSection = document.getElementById('profile-section');
const logoutBtn = document.getElementById('logout-btn');

const profileFields = {
  id: document.getElementById('profile-id'),
  username: document.getElementById('profile-username'),
  email: document.getElementById('profile-email'),
  createdAt: document.getElementById('profile-created-at'),
};

function setMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle('error', isError);
}

function setTab(tabName) {
  tabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.tab === tabName));
  forms.forEach((form) => form.classList.toggle('active', form.id === `${tabName}-form`));
  setMessage('');
}

async function request(path, options = {}) {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || '요청 처리에 실패했습니다.');
  }

  return data;
}

function renderProfile(user) {
  profileFields.id.textContent = user.id;
  profileFields.username.textContent = user.username;
  profileFields.email.textContent = user.email;
  profileFields.createdAt.textContent = new Date(user.created_at).toLocaleString('ko-KR');
  authSection.classList.add('hidden');
  profileSection.classList.remove('hidden');
  setMessage('');
}

async function loadProfile() {
  try {
    const { user } = await request('/profile');
    renderProfile(user);
  } catch (error) {
    localStorage.removeItem('token');
    profileSection.classList.add('hidden');
    authSection.classList.remove('hidden');
  }
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => setTab(tab.dataset.tab));
});

document.getElementById('signup-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const payload = Object.fromEntries(formData.entries());

  try {
    const { token, user } = await request('/signup', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    localStorage.setItem('token', token);
    renderProfile(user);
  } catch (error) {
    setMessage(error.message, true);
  }
});

document.getElementById('login-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const payload = Object.fromEntries(formData.entries());

  try {
    const { token, user } = await request('/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    localStorage.setItem('token', token);
    renderProfile(user);
  } catch (error) {
    setMessage(error.message, true);
  }
});

logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('token');
  profileSection.classList.add('hidden');
  authSection.classList.remove('hidden');
  setTab('login');
  setMessage('로그아웃되었습니다.');
});

loadProfile();
