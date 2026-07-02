import { put, query, getAll } from './db.js';
import { awardXP, XP_EVENTS } from './xp.js';

export async function getQuestions(category = null, count = 10, difficulty = null) {
  let questions;
  if (category && category !== 'all') {
    questions = await query('questions', 'category', category);
  } else {
    questions = await getAll('questions');
  }
  if (difficulty) questions = questions.filter(q => q.difficulty == difficulty);
  return shuffle(questions).slice(0, count);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export async function submitQuizAttempt(userId, category, questions, answers, timeTaken, isBattle = false, won = false) {
  let score = 0;
  const mistakes = [];

  questions.forEach((q, i) => {
    const userAns = answers[i];
    const correct = q.type === 'mcq' ? userAns == q.answer : userAns?.toLowerCase().trim() === String(q.answer).toLowerCase().trim();
    if (correct) {
      score++;
    } else {
      mistakes.push({ questionId: q.id, category: q.category, tags: q.tags || [], userAnswer: userAns, correctAnswer: q.answer });
    }
  });

  const attempt = {
    userId,
    category,
    score,
    total: questions.length,
    answers,
    timeTaken,
    date: Date.now(),
    mistakes,
    isBattle,
    won,
    accuracy: Math.round((score / questions.length) * 100),
  };

  await put('quizAttempts', attempt);

  // Award XP
  let xpAmount = score > 0 ? XP_EVENTS.QUIZ_PASS : 10;
  if (score === questions.length) xpAmount = XP_EVENTS.QUIZ_PERFECT;
  if (isBattle && won) xpAmount += XP_EVENTS.BATTLE_WIN - XP_EVENTS.QUIZ_PASS;
  if (isBattle) xpAmount = Math.max(xpAmount, XP_EVENTS.BATTLE_PLAY);

  const xpResult = await awardXP(userId, xpAmount, `quiz:${category}`);

  return { score, total: questions.length, accuracy: attempt.accuracy, mistakes, xpResult };
}

export async function getErrorAnalysis(userId) {
  const attempts = await query('quizAttempts', 'userId', userId);
  const tagErrors = {};
  const categoryErrors = {};

  attempts.forEach(a => {
    (a.mistakes || []).forEach(m => {
      categoryErrors[m.category] = (categoryErrors[m.category] || 0) + 1;
      (m.tags || []).forEach(t => {
        tagErrors[t] = (tagErrors[t] || 0) + 1;
      });
    });
  });

  const weakCategories = Object.entries(categoryErrors)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([cat, count]) => ({ category: cat, errorCount: count }));

  return { weakCategories, tagErrors };
}

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function createTimer(seconds, onTick, onEnd) {
  let remaining = seconds;
  let intervalId;

  const start = () => {
    intervalId = setInterval(() => {
      remaining--;
      onTick(remaining);
      if (remaining <= 0) { clearInterval(intervalId); onEnd(); }
    }, 1000);
  };

  const stop = () => clearInterval(intervalId);
  const getRemaining = () => remaining;

  return { start, stop, getRemaining };
}
