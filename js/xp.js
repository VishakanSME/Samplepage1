import { get, put, getAll, query } from './db.js';
import { updateSession, getSession } from './auth.js';
import { ACHIEVEMENTS, getAchievementById } from './data/achievements.js';

// XP required per level (cumulative)
const LEVEL_THRESHOLDS = [0];
for (let i = 1; i <= 50; i++) {
  LEVEL_THRESHOLDS.push(LEVEL_THRESHOLDS[i - 1] + Math.floor(100 * Math.pow(1.15, i - 1)));
}

export const LEVEL_NAMES = [
  '', 'Novice', 'Apprentice', 'Student', 'Scholar', 'Thinker',
  'Analyst', 'Strategist', 'Expert', 'Veteran', 'Master',
  'Virtuoso', 'Prodigy', 'Sage', 'Elder', 'Legend',
  'Grandmaster', 'Champion', 'Titan', 'Myth', 'Deity',
  ...Array(30).fill('Transcendent'),
];

export function levelFromXP(xp) {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 1; i--) {
    if (xp >= LEVEL_THRESHOLDS[i]) return Math.min(i, 50);
  }
  return 1;
}

export function xpToNextLevel(xp) {
  const level = levelFromXP(xp);
  if (level >= 50) return 0;
  return LEVEL_THRESHOLDS[level + 1] - xp;
}

export function levelProgress(xp) {
  const level = levelFromXP(xp);
  if (level >= 50) return 100;
  const current = LEVEL_THRESHOLDS[level];
  const next = LEVEL_THRESHOLDS[level + 1];
  return Math.round(((xp - current) / (next - current)) * 100);
}

export const XP_EVENTS = {
  LESSON_COMPLETE: 50,
  QUIZ_PASS: 100,
  QUIZ_PERFECT: 200,
  DAILY_LOGIN: 25,
  STREAK_BONUS: 10,
  FLASHCARD_SESSION: 20,
  BATTLE_WIN: 150,
  BATTLE_PLAY: 30,
  COURSE_COMPLETE: 500,
  FIRST_ENROLLMENT: 10,
};

export async function awardXP(userId, amount, reason = '') {
  const user = await get('users', userId);
  if (!user) return null;

  const oldLevel = levelFromXP(user.xp);
  user.xp += amount;
  const newLevel = levelFromXP(user.xp);
  user.level = newLevel;

  await put('users', user);
  updateSession({ xp: user.xp, level: user.level });

  const leveled = newLevel > oldLevel;
  const newAchievements = await checkAchievements(userId, user);

  return { xp: user.xp, level: newLevel, leveled, levelName: LEVEL_NAMES[newLevel] || 'Legend', newAchievements };
}

export async function buildStats(userId, user) {
  const attempts = await query('quizAttempts', 'userId', userId);
  const sessions = await query('studySessions', 'userId', userId);
  const cards = await query('flashcards', 'userId', userId);

  const totalQuizzes = attempts.length;
  const perfectScores = attempts.filter(a => a.score === a.total).length;
  const avgAccuracy = totalQuizzes > 0
    ? Math.round(attempts.reduce((s, a) => s + (a.score / a.total) * 100, 0) / totalQuizzes)
    : 0;
  const fastestQuiz = attempts.length ? Math.min(...attempts.map(a => a.timeTaken || 9999)) : 9999;

  const categoriesAttempted = new Set(attempts.map(a => a.category)).size;
  const cardsReviewed = cards.reduce((s, c) => s + (c.history ? c.history.length : 0), 0);

  const now = new Date();
  const hour = now.getHours();

  return {
    totalXP: user.xp,
    level: user.level,
    currentStreak: user.streak || 0,
    enrolledCourses: (user.enrolledCourses || []).length,
    completedLessons: (user.completedLessons || []).length,
    completedCourses: 0,
    totalQuizzes,
    perfectScores,
    avgAccuracy,
    fastestQuiz,
    cardsReviewed,
    categoriesCompleted: categoriesAttempted,
    battlesPlayed: attempts.filter(a => a.isBattle).length,
    battlesWon: attempts.filter(a => a.isBattle && a.won).length,
    nightStudy: hour >= 0 && hour < 4,
    earlyStudy: hour >= 4 && hour < 6,
  };
}

export async function checkAchievements(userId, user) {
  if (!user) user = await get('users', userId);
  if (!user) return [];

  const stats = await buildStats(userId, user);
  const existing = new Set(user.achievements || []);
  const newOnes = [];

  for (const ach of ACHIEVEMENTS) {
    if (existing.has(ach.id)) continue;
    try {
      if (ach.check(stats)) {
        newOnes.push(ach);
        existing.add(ach.id);
      }
    } catch {}
  }

  if (newOnes.length) {
    user.achievements = [...existing];
    await put('users', user);
  }

  return newOnes;
}
