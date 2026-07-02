import { getSession, logout } from './auth.js';
import { levelFromXP, levelProgress, LEVEL_NAMES } from './xp.js';
import { loadTheme } from './themes.js';

const NAV_LINKS = [
  { href: 'dashboard.html', label: 'Dashboard', icon: '🏠' },
  { href: 'courses.html', label: 'Courses', icon: '📚' },
  { href: 'quiz.html', label: 'Quiz', icon: '🎯' },
  { href: 'flashcards.html', label: 'Flashcards', icon: '🃏' },
  { href: 'battle.html', label: 'Battle', icon: '⚔️' },
  { href: 'leaderboard.html', label: 'Leaderboard', icon: '🏆' },
  { href: 'knowledge-map.html', label: 'Mind Map', icon: '🗺️' },
  { href: 'study-planner.html', label: 'Planner', icon: '📅' },
  { href: 'analytics.html', label: 'Analytics', icon: '📊' },
  { href: 'code-playground.html', label: 'Code Lab', icon: '💻' },
];

export async function initNav(activePage = '') {
  const session = getSession();
  if (!session) return;

  const level = levelFromXP(session.xp || 0);
  const progress = levelProgress(session.xp || 0);
  const levelName = LEVEL_NAMES[level] || 'Legend';

  await loadTheme(session.userId);

  const navHtml = `
    <nav class="main-nav">
      <div class="nav-brand">
        <a href="dashboard.html" class="brand-link">
          <span class="brand-icon">🎓</span>
          <span class="brand-name">LearnForge</span>
        </a>
        <button class="nav-toggle" id="navToggle" aria-label="Toggle menu">☰</button>
      </div>
      <div class="nav-links" id="navLinks">
        ${NAV_LINKS.map(l => `
          <a href="${l.href}" class="nav-link ${activePage === l.href ? 'active' : ''}">
            <span class="nav-icon">${l.icon}</span>
            <span class="nav-label">${l.label}</span>
          </a>
        `).join('')}
        ${session.role === 'admin' || session.role === 'instructor' ? `
          <a href="admin.html" class="nav-link ${activePage === 'admin.html' ? 'active' : ''}">
            <span class="nav-icon">⚙️</span>
            <span class="nav-label">Admin</span>
          </a>
        ` : ''}
      </div>
      <div class="nav-user">
        <div class="user-xp-bar" title="Level ${level} — ${levelName}">
          <div class="xp-info">
            <span class="xp-level">Lv.${level}</span>
            <span class="xp-name">${levelName}</span>
          </div>
          <div class="xp-track">
            <div class="xp-fill" style="width:${progress}%"></div>
          </div>
        </div>
        <div class="nav-user-menu">
          <button class="user-avatar-btn" id="userMenuBtn">
            ${session.username.charAt(0).toUpperCase()}
          </button>
          <div class="user-dropdown" id="userDropdown">
            <div class="dropdown-header">
              <strong>${session.username}</strong>
              <span class="role-badge ${session.role}">${session.role}</span>
            </div>
            <a href="profile.html" class="dropdown-item">👤 Profile</a>
            <a href="settings.html" class="dropdown-item">⚙️ Settings</a>
            <button class="dropdown-item danger" id="logoutBtn">🚪 Logout</button>
          </div>
        </div>
      </div>
    </nav>
    <div class="nav-offline-banner" id="offlineBanner" style="display:none">
      📡 You're offline — using cached content
    </div>
  `;

  const wrapper = document.createElement('div');
  wrapper.innerHTML = navHtml;
  document.body.insertBefore(wrapper.firstElementChild, document.body.firstChild);
  const banner = wrapper.querySelector('#offlineBanner');
  if (banner) document.body.insertBefore(banner, document.body.children[1]);

  // Wire up events
  document.getElementById('logoutBtn')?.addEventListener('click', logout);
  document.getElementById('userMenuBtn')?.addEventListener('click', () => {
    document.getElementById('userDropdown')?.classList.toggle('open');
  });
  document.getElementById('navToggle')?.addEventListener('click', () => {
    document.getElementById('navLinks')?.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-user-menu')) {
      document.getElementById('userDropdown')?.classList.remove('open');
    }
  });

  // Offline banner
  const updateOnline = () => {
    const b = document.getElementById('offlineBanner');
    if (b) b.style.display = navigator.onLine ? 'none' : 'flex';
  };
  window.addEventListener('online', updateOnline);
  window.addEventListener('offline', updateOnline);
  updateOnline();

  // Register service worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Animate XP bar on load
  requestAnimationFrame(() => {
    const fill = document.querySelector('.xp-fill');
    if (fill) { fill.style.width = '0'; setTimeout(() => { fill.style.width = `${progress}%`; }, 100); }
  });
}

export function showToast(message, type = 'info', duration = 4000) {
  const container = document.getElementById('toast-container') || (() => {
    const c = document.createElement('div');
    c.id = 'toast-container';
    document.body.appendChild(c);
    return c;
  })();

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, duration);
}

export function showAchievementUnlock(achievement) {
  const el = document.createElement('div');
  el.className = 'achievement-popup';
  el.innerHTML = `
    <div class="ach-icon">${achievement.icon}</div>
    <div class="ach-text">
      <div class="ach-title">Achievement Unlocked!</div>
      <div class="ach-name">${achievement.name}</div>
      <div class="ach-desc">${achievement.desc}</div>
    </div>
  `;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 600);
  }, 5000);
}

export function showLevelUp(level, levelName) {
  const el = document.createElement('div');
  el.className = 'level-up-modal';
  el.innerHTML = `
    <div class="level-up-content">
      <div class="level-up-stars">⭐⭐⭐</div>
      <div class="level-up-title">Level Up!</div>
      <div class="level-up-level">Level ${level}</div>
      <div class="level-up-name">${levelName}</div>
      <button class="btn btn-primary" onclick="this.closest('.level-up-modal').remove()">Awesome!</button>
    </div>
  `;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
}

export async function handleXPResult(xpResult) {
  if (!xpResult) return;
  if (xpResult.leveled) showLevelUp(xpResult.level, xpResult.levelName);
  for (const ach of (xpResult.newAchievements || [])) {
    await new Promise(r => setTimeout(r, 1500));
    showAchievementUnlock(ach);
  }
}
