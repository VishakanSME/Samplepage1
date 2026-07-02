// IndexedDB wrapper — single shared promise for DB connection
const DB_NAME = 'lmsDB';
const DB_VERSION = 1;
let _dbPromise = null;

export function openDB() {
  if (_dbPromise) return _dbPromise;
  _dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      const { oldVersion } = e;
      if (oldVersion < 1) {
        // users
        const users = db.createObjectStore('users', { keyPath: 'id', autoIncrement: true });
        users.createIndex('username', 'username', { unique: true });
        users.createIndex('email', 'email', { unique: true });

        // courses
        const courses = db.createObjectStore('courses', { keyPath: 'id' });
        courses.createIndex('category', 'category', { unique: false });

        // questions
        const questions = db.createObjectStore('questions', { keyPath: 'id' });
        questions.createIndex('category', 'category', { unique: false });
        questions.createIndex('difficulty', 'difficulty', { unique: false });

        // quizAttempts
        const attempts = db.createObjectStore('quizAttempts', { keyPath: 'id', autoIncrement: true });
        attempts.createIndex('userId', 'userId', { unique: false });
        attempts.createIndex('category', 'category', { unique: false });

        // flashcards
        const cards = db.createObjectStore('flashcards', { keyPath: 'id', autoIncrement: true });
        cards.createIndex('userId', 'userId', { unique: false });
        cards.createIndex('userId_nextReview', ['userId', 'nextReview'], { unique: false });

        // studySessions
        const sessions = db.createObjectStore('studySessions', { keyPath: 'id', autoIncrement: true });
        sessions.createIndex('userId', 'userId', { unique: false });

        // userSettings
        db.createObjectStore('userSettings', { keyPath: 'userId' });

        // lessonProgress
        const progress = db.createObjectStore('lessonProgress', { keyPath: 'id' });
        progress.createIndex('userId', 'userId', { unique: false });

        // notifications
        const notifs = db.createObjectStore('notifications', { keyPath: 'id', autoIncrement: true });
        notifs.createIndex('userId', 'userId', { unique: false });
      }
    };
    req.onsuccess = (e) => resolve(e.target.result);
    req.onerror = (e) => reject(e.target.error);
  });
  return _dbPromise;
}

export async function put(storeName, record) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    const req = store.put(record);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function get(storeName, key) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const req = store.get(key);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function getAll(storeName) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function del(storeName, key) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    const req = store.delete(key);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

export async function query(storeName, indexName, value) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const index = store.index(indexName);
    const req = index.getAll(value);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function queryRange(storeName, indexName, lower, upper) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const index = store.index(indexName);
    const range = IDBKeyRange.bound(lower, upper);
    const req = index.getAll(range);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function getByIndex(storeName, indexName, value) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const index = store.index(indexName);
    const req = index.get(value);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function count(storeName) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const req = store.count();
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

// Seed database with initial data (idempotent)
export async function seedIfNeeded(questionsData, coursesData) {
  const settings = await get('userSettings', '__seeded__');
  if (settings) return;

  const db = await openDB();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(['questions', 'courses', 'userSettings'], 'readwrite');
    const qStore = tx.objectStore('questions');
    const cStore = tx.objectStore('courses');
    const sStore = tx.objectStore('userSettings');

    questionsData.forEach(q => qStore.put(q));
    coursesData.forEach(c => cStore.put(c));
    sStore.put({ userId: '__seeded__', value: true, date: Date.now() });

    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}
