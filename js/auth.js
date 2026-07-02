import { openDB, put, getByIndex, get, query } from './db.js';

const SESSION_KEY = 'lmsSession';

async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password + 'lms_salt_2024');
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function register({ username, email, password, role = 'student', learningStyle = 'reading' }) {
  const hash = await hashPassword(password);
  const user = {
    username: username.trim().toLowerCase(),
    email: email.trim().toLowerCase(),
    passwordHash: hash,
    role,
    learningStyle,
    xp: 0,
    level: 1,
    streak: 0,
    lastActive: Date.now(),
    enrolledCourses: [],
    completedLessons: [],
    achievements: [],
    joinDate: Date.now(),
    banned: false,
  };
  try {
    const id = await put('users', user);
    return { success: true, userId: id };
  } catch (e) {
    if (e.name === 'ConstraintError') return { success: false, error: 'Username or email already exists.' };
    return { success: false, error: e.message };
  }
}

export async function login(username, password, remember = false) {
  const user = await getByIndex('users', 'username', username.trim().toLowerCase());
  if (!user) return { success: false, error: 'User not found.' };
  if (user.banned) return { success: false, error: 'Account suspended.' };

  const hash = await hashPassword(password);
  if (hash !== user.passwordHash) return { success: false, error: 'Incorrect password.' };

  // Update streak
  const now = Date.now();
  const oneDayMs = 86400000;
  const lastActiveDay = Math.floor(user.lastActive / oneDayMs);
  const todayDay = Math.floor(now / oneDayMs);
  let newStreak = user.streak || 0;
  if (todayDay - lastActiveDay === 1) newStreak += 1;
  else if (todayDay - lastActiveDay > 1) newStreak = 1;
  // Same day: keep streak

  user.lastActive = now;
  user.streak = newStreak;
  await put('users', user);

  const session = { userId: user.id, username: user.username, role: user.role, xp: user.xp, level: user.level };
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  if (remember) localStorage.setItem(SESSION_KEY, JSON.stringify(session));

  return { success: true, user: session, streak: newStreak };
}

export function logout() {
  sessionStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(SESSION_KEY);
  window.location.href = 'login.html';
}

export function getSession() {
  const raw = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

export function requireAuth(minRole = 'student') {
  const session = getSession();
  if (!session) {
    window.location.href = 'login.html';
    return null;
  }
  const ROLES = { student: 0, instructor: 1, admin: 2 };
  if (ROLES[session.role] < ROLES[minRole]) {
    window.location.href = 'dashboard.html';
    return null;
  }
  // Sync session from localStorage if sessionStorage is empty
  if (!sessionStorage.getItem(SESSION_KEY) && localStorage.getItem(SESSION_KEY)) {
    sessionStorage.setItem(SESSION_KEY, localStorage.getItem(SESSION_KEY));
  }
  return session;
}

export function updateSession(updates) {
  const session = getSession();
  if (!session) return;
  const updated = { ...session, ...updates };
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(updated));
  if (localStorage.getItem(SESSION_KEY)) localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
}

export async function getFullUser(userId) {
  return get('users', userId);
}

export async function isAdmin() {
  const s = getSession();
  return s && s.role === 'admin';
}
