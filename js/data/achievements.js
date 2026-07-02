// 30 achievement definitions
export const ACHIEVEMENTS = [
  // Quiz achievements
  { id: 'first_quiz', name: 'Quiz Rookie', desc: 'Complete your first quiz', icon: '🎯', category: 'quiz',
    check: (stats) => stats.totalQuizzes >= 1 },
  { id: 'perfect_score', name: 'Perfectionist', desc: 'Get a perfect score on a quiz', icon: '💯', category: 'quiz',
    check: (stats) => stats.perfectScores >= 1 },
  { id: 'perfect_10', name: 'Perfect Machine', desc: 'Get 10 perfect quiz scores', icon: '🏆', category: 'quiz',
    check: (stats) => stats.perfectScores >= 10 },
  { id: 'speed_demon', name: 'Speed Demon', desc: 'Finish a 10-question quiz in under 60 seconds', icon: '⚡', category: 'quiz',
    check: (stats) => stats.fastestQuiz <= 60 },
  { id: 'quiz_10', name: 'Quiz Enthusiast', desc: 'Complete 10 quizzes', icon: '📝', category: 'quiz',
    check: (stats) => stats.totalQuizzes >= 10 },
  { id: 'quiz_50', name: 'Quiz Master', desc: 'Complete 50 quizzes', icon: '🎓', category: 'quiz',
    check: (stats) => stats.totalQuizzes >= 50 },
  { id: 'accuracy_90', name: 'Sharp Shooter', desc: 'Maintain 90%+ accuracy over 10 quizzes', icon: '🎯', category: 'quiz',
    check: (stats) => stats.totalQuizzes >= 10 && stats.avgAccuracy >= 90 },

  // Streak achievements
  { id: 'streak_3', name: 'Getting Warm', desc: 'Maintain a 3-day study streak', icon: '🔥', category: 'streak',
    check: (stats) => stats.currentStreak >= 3 },
  { id: 'streak_7', name: 'Week Warrior', desc: 'Maintain a 7-day study streak', icon: '🔥🔥', category: 'streak',
    check: (stats) => stats.currentStreak >= 7 },
  { id: 'streak_30', name: 'Streak Master', desc: 'Maintain a 30-day study streak', icon: '🌟', category: 'streak',
    check: (stats) => stats.currentStreak >= 30 },
  { id: 'streak_100', name: 'Unstoppable', desc: 'Maintain a 100-day study streak', icon: '💎', category: 'streak',
    check: (stats) => stats.currentStreak >= 100 },

  // XP/Level achievements
  { id: 'level_5', name: 'Rising Star', desc: 'Reach level 5', icon: '⭐', category: 'progress',
    check: (stats) => stats.level >= 5 },
  { id: 'level_10', name: 'Dedicated Learner', desc: 'Reach level 10', icon: '🌠', category: 'progress',
    check: (stats) => stats.level >= 10 },
  { id: 'level_25', name: 'Scholar', desc: 'Reach level 25', icon: '📚', category: 'progress',
    check: (stats) => stats.level >= 25 },
  { id: 'level_50', name: 'Legend', desc: 'Reach the maximum level 50', icon: '👑', category: 'progress',
    check: (stats) => stats.level >= 50 },
  { id: 'xp_1000', name: 'Point Collector', desc: 'Earn 1,000 XP total', icon: '💫', category: 'progress',
    check: (stats) => stats.totalXP >= 1000 },
  { id: 'xp_10000', name: 'XP Hoarder', desc: 'Earn 10,000 XP total', icon: '✨', category: 'progress',
    check: (stats) => stats.totalXP >= 10000 },

  // Course achievements
  { id: 'first_course', name: 'First Steps', desc: 'Enroll in your first course', icon: '📖', category: 'course',
    check: (stats) => stats.enrolledCourses >= 1 },
  { id: 'first_lesson', name: 'Knowledge Seeker', desc: 'Complete your first lesson', icon: '💡', category: 'course',
    check: (stats) => stats.completedLessons >= 1 },
  { id: 'lessons_10', name: 'Fast Learner', desc: 'Complete 10 lessons', icon: '📗', category: 'course',
    check: (stats) => stats.completedLessons >= 10 },
  { id: 'lessons_50', name: 'Bookworm', desc: 'Complete 50 lessons', icon: '📚', category: 'course',
    check: (stats) => stats.completedLessons >= 50 },
  { id: 'course_complete', name: 'Graduate', desc: 'Complete an entire course', icon: '🎓', category: 'course',
    check: (stats) => stats.completedCourses >= 1 },

  // Flashcard achievements
  { id: 'first_flashcard', name: 'Card Shark', desc: 'Review your first flashcard', icon: '🃏', category: 'flashcards',
    check: (stats) => stats.cardsReviewed >= 1 },
  { id: 'cards_100', name: 'Memory Master', desc: 'Review 100 flashcards', icon: '🧠', category: 'flashcards',
    check: (stats) => stats.cardsReviewed >= 100 },
  { id: 'cards_500', name: 'Spaced Sage', desc: 'Review 500 flashcards', icon: '🔮', category: 'flashcards',
    check: (stats) => stats.cardsReviewed >= 500 },

  // Battle achievements
  { id: 'first_battle', name: 'Gladiator', desc: 'Complete your first quiz battle', icon: '⚔️', category: 'battle',
    check: (stats) => stats.battlesPlayed >= 1 },
  { id: 'battle_winner', name: 'Champion', desc: 'Win 5 quiz battles', icon: '🏅', category: 'battle',
    check: (stats) => stats.battlesWon >= 5 },

  // Special achievements
  { id: 'night_owl', name: 'Night Owl', desc: 'Study after midnight (local time)', icon: '🦉', category: 'special',
    check: (stats) => stats.nightStudy === true },
  { id: 'early_bird', name: 'Early Bird', desc: 'Study before 6am', icon: '🐦', category: 'special',
    check: (stats) => stats.earlyStudy === true },
  { id: 'polymath', name: 'Polymath', desc: 'Complete quizzes in all 5 categories', icon: '🌐', category: 'special',
    check: (stats) => stats.categoriesCompleted >= 5 },
];

export function getAchievementById(id) {
  return ACHIEVEMENTS.find(a => a.id === id);
}
