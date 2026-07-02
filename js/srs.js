// SuperMemo SM-2 spaced repetition algorithm
import { put, query, get } from './db.js';

// quality: 0-5 (0=blackout, 1=wrong, 2=wrong but familiar, 3=correct hard, 4=correct, 5=perfect)
export function calcNextReview(card, quality) {
  let { repetitions = 0, interval = 1, easeFactor = 2.5 } = card;

  if (quality < 3) {
    repetitions = 0;
    interval = 1;
  } else {
    easeFactor = Math.max(1.3, easeFactor + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    if (repetitions === 0) interval = 1;
    else if (repetitions === 1) interval = 6;
    else interval = Math.round(interval * easeFactor);
    repetitions++;
  }

  const nextReview = Date.now() + interval * 86400000;
  return { ...card, repetitions, interval, easeFactor, nextReview };
}

export async function getDueCards(userId, limit = 20) {
  const allCards = await query('flashcards', 'userId', userId);
  const now = Date.now();
  const due = allCards.filter(c => !c.nextReview || c.nextReview <= now);
  return due.slice(0, limit);
}

export async function reviewCard(card, quality) {
  const updated = calcNextReview(card, quality);
  updated.lastReviewed = Date.now();
  updated.history = [...(card.history || []), { date: Date.now(), quality }];
  await put('flashcards', updated);
  return updated;
}

export async function initFlashcardsForUser(userId, questions) {
  const existing = await query('flashcards', 'userId', userId);
  const existingIds = new Set(existing.map(c => c.questionId));
  const newCards = questions
    .filter(q => !existingIds.has(q.id))
    .map(q => ({
      userId,
      questionId: q.id,
      question: q.text,
      answer: Array.isArray(q.options) ? `${q.options[q.answer]} — ${q.explanation || ''}` : q.answer,
      category: q.category,
      repetitions: 0,
      interval: 1,
      easeFactor: 2.5,
      nextReview: Date.now(),
      history: [],
    }));
  for (const card of newCards) await put('flashcards', card);
  return newCards.length;
}

export function qualityLabel(q) {
  return ['Blackout', 'Wrong', 'Familiar', 'Hard', 'Good', 'Perfect'][q] || 'Unknown';
}

export function daysUntilReview(card) {
  if (!card.nextReview) return 0;
  return Math.max(0, Math.round((card.nextReview - Date.now()) / 86400000));
}
