import { get, put } from './db.js';

export const THEMES = {
  default: {
    name: 'Classic Blue',
    '--primary': '#4285f4',
    '--primary-dark': '#2a6dd9',
    '--primary-light': '#e8f0fe',
    '--accent': '#fbbc04',
    '--success': '#34a853',
    '--danger': '#ea4335',
    '--bg': '#f0f4ff',
    '--surface': '#ffffff',
    '--surface2': '#f8f9fa',
    '--border': '#e0e0e0',
    '--text': '#1a1a2e',
    '--text-muted': '#666688',
    '--nav-bg': '#ffffff',
    '--shadow': '0 2px 12px rgba(66,133,244,0.12)',
  },
  dark: {
    name: 'Dark Mode',
    '--primary': '#7b9fff',
    '--primary-dark': '#5a7de0',
    '--primary-light': '#1e2a3a',
    '--accent': '#ffd60a',
    '--success': '#52c784',
    '--danger': '#ff6b6b',
    '--bg': '#0d1117',
    '--surface': '#161b22',
    '--surface2': '#21262d',
    '--border': '#30363d',
    '--text': '#e6edf3',
    '--text-muted': '#8b949e',
    '--nav-bg': '#161b22',
    '--shadow': '0 2px 12px rgba(0,0,0,0.4)',
  },
  forest: {
    name: 'Forest Green',
    '--primary': '#2d9e6b',
    '--primary-dark': '#1d7a50',
    '--primary-light': '#e8f5ee',
    '--accent': '#f4a261',
    '--success': '#2dc653',
    '--danger': '#e63946',
    '--bg': '#f0f7f0',
    '--surface': '#ffffff',
    '--surface2': '#f2f7f2',
    '--border': '#c8e6c9',
    '--text': '#1b3a2d',
    '--text-muted': '#5a7a6a',
    '--nav-bg': '#ffffff',
    '--shadow': '0 2px 12px rgba(45,158,107,0.12)',
  },
  ocean: {
    name: 'Ocean Teal',
    '--primary': '#00897b',
    '--primary-dark': '#00695c',
    '--primary-light': '#e0f2f1',
    '--accent': '#ff7043',
    '--success': '#43a047',
    '--danger': '#e53935',
    '--bg': '#e0f7fa',
    '--surface': '#ffffff',
    '--surface2': '#f5fdfe',
    '--border': '#b2dfdb',
    '--text': '#00352d',
    '--text-muted': '#457068',
    '--nav-bg': '#ffffff',
    '--shadow': '0 2px 12px rgba(0,137,123,0.12)',
  },
  neon: {
    name: 'Neon Purple',
    '--primary': '#9c27b0',
    '--primary-dark': '#7b1fa2',
    '--primary-light': '#1a0a2e',
    '--accent': '#00e5ff',
    '--success': '#00e676',
    '--danger': '#ff1744',
    '--bg': '#0a0014',
    '--surface': '#12001a',
    '--surface2': '#1a0025',
    '--border': '#3d0060',
    '--text': '#f3e5ff',
    '--text-muted': '#ce93d8',
    '--nav-bg': '#12001a',
    '--shadow': '0 2px 16px rgba(156,39,176,0.3)',
  },
};

export function applyTheme(name) {
  const theme = THEMES[name] || THEMES.default;
  const root = document.documentElement;
  Object.entries(theme).forEach(([k, v]) => {
    if (k.startsWith('--')) root.style.setProperty(k, v);
  });
  root.setAttribute('data-theme', name);
}

export async function loadTheme(userId) {
  let themeName = 'default';
  if (userId) {
    const settings = await get('userSettings', `settings_${userId}`);
    if (settings && settings.theme) themeName = settings.theme;
  } else {
    themeName = localStorage.getItem('lms_theme') || 'default';
  }
  applyTheme(themeName);
  return themeName;
}

export async function saveTheme(userId, themeName) {
  if (userId) {
    const existing = await get('userSettings', `settings_${userId}`) || { id: `settings_${userId}`, userId };
    existing.theme = themeName;
    await put('userSettings', existing);
  } else {
    localStorage.setItem('lms_theme', themeName);
  }
  applyTheme(themeName);
}

export function getCSSVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}
