// 10 courses with modules and rich lesson content
export const COURSES = [
  {
    id: 'c001',
    title: 'Aptitude Mastery',
    description: 'Master quantitative aptitude from scratch — number systems, percentages, ratios, time-speed-distance, and more.',
    category: 'aptitude',
    difficulty: 'Beginner',
    instructor: 'Dr. Priya Sharma',
    duration: '12 hours',
    tags: ['aptitude', 'quantitative', 'placement', 'competitive'],
    rating: 4.8,
    enrolledCount: 3421,
    modules: [
      {
        id: 'c001m01', title: 'Number Systems Fundamentals', lessons: [
          { id: 'c001m01l01', title: 'Natural, Whole & Integer Numbers', type: 'text', duration: 15,
            content: `<h2>Number Systems Fundamentals</h2>
<p>Understanding number systems is the bedrock of all quantitative reasoning. Let's break them down methodically.</p>
<h3>Types of Numbers</h3>
<ul>
  <li><strong>Natural Numbers (ℕ):</strong> 1, 2, 3, 4, ... — counting numbers</li>
  <li><strong>Whole Numbers (W):</strong> 0, 1, 2, 3, ... — natural numbers + zero</li>
  <li><strong>Integers (Z):</strong> ..., −3, −2, −1, 0, 1, 2, 3, ... — whole numbers + negatives</li>
  <li><strong>Rational Numbers (Q):</strong> Numbers expressible as p/q where q≠0 (e.g., 1/2, 3.5)</li>
  <li><strong>Irrational Numbers:</strong> Cannot be expressed as p/q (e.g., √2, π)</li>
  <li><strong>Real Numbers (ℝ):</strong> All rational and irrational numbers</li>
</ul>
<h3>Divisibility Rules</h3>
<p>Memorize these rules — they save crucial time in exams:</p>
<table><tr><th>Divisor</th><th>Rule</th></tr>
<tr><td>2</td><td>Last digit is even</td></tr>
<tr><td>3</td><td>Sum of digits divisible by 3</td></tr>
<tr><td>4</td><td>Last 2 digits divisible by 4</td></tr>
<tr><td>5</td><td>Last digit is 0 or 5</td></tr>
<tr><td>9</td><td>Sum of digits divisible by 9</td></tr>
<tr><td>11</td><td>Alternating sum of digits divisible by 11</td></tr>
</table>
<h3>Practice Tip</h3>
<p class="tip-box">⚡ Always check divisibility before attempting full division. This alone can cut your solving time by 40%.</p>` },
          { id: 'c001m01l02', title: 'HCF and LCM Techniques', type: 'text', duration: 20,
            content: `<h2>HCF and LCM — Fast Techniques</h2>
<h3>Highest Common Factor (HCF)</h3>
<p>HCF of two numbers is the largest number that divides both. Methods:</p>
<ol>
  <li><strong>Prime Factorization:</strong> Find prime factors → take common factors with lowest powers</li>
  <li><strong>Euclidean Algorithm:</strong> HCF(a,b) = HCF(b, a mod b) until remainder = 0</li>
</ol>
<h3>Least Common Multiple (LCM)</h3>
<p>LCM is the smallest number divisible by both. <code>LCM × HCF = Product of two numbers</code></p>
<h3>Key Formulas</h3>
<ul>
  <li>LCM(a,b) = a×b / HCF(a,b)</li>
  <li>For fractions: HCF = HCF of numerators / LCM of denominators</li>
  <li>For fractions: LCM = LCM of numerators / HCF of denominators</li>
</ul>
<div class="example-box">
  <strong>Example:</strong> Find HCF and LCM of 36 and 48.<br>
  36 = 2² × 3², 48 = 2⁴ × 3<br>
  HCF = 2² × 3 = 12, LCM = 2⁴ × 3² = 144<br>
  Verify: 12 × 144 = 1728 = 36 × 48 ✓
</div>` },
        ]
      },
      {
        id: 'c001m02', title: 'Percentages & Profit/Loss', lessons: [
          { id: 'c001m02l01', title: 'Percentage Calculations', type: 'text', duration: 18,
            content: `<h2>Percentages — Complete Guide</h2>
<p>Percentages appear in 30%+ of aptitude questions. Master them thoroughly.</p>
<h3>Core Formulas</h3>
<ul>
  <li>Percentage = (Part / Whole) × 100</li>
  <li>% Change = [(New − Old) / Old] × 100</li>
  <li>Successive changes: Combined% = a + b + ab/100</li>
</ul>
<h3>Quick Percentage Table</h3>
<table>
  <tr><th>Fraction</th><th>Decimal</th><th>Percent</th></tr>
  <tr><td>1/2</td><td>0.5</td><td>50%</td></tr>
  <tr><td>1/3</td><td>0.333</td><td>33.33%</td></tr>
  <tr><td>1/4</td><td>0.25</td><td>25%</td></tr>
  <tr><td>1/5</td><td>0.2</td><td>20%</td></tr>
  <tr><td>1/8</td><td>0.125</td><td>12.5%</td></tr>
</table>` },
        ]
      },
    ]
  },
  {
    id: 'c002',
    title: 'Logical Reasoning Pro',
    description: 'Crack logical reasoning with systematic approaches to syllogisms, analogies, coding-decoding, and puzzle solving.',
    category: 'logic',
    difficulty: 'Beginner',
    instructor: 'Prof. Rahul Mehta',
    duration: '10 hours',
    tags: ['logic', 'reasoning', 'placement', 'aptitude'],
    rating: 4.7,
    enrolledCount: 2891,
    modules: [
      {
        id: 'c002m01', title: 'Syllogisms & Deductive Reasoning', lessons: [
          { id: 'c002m01l01', title: 'Introduction to Syllogisms', type: 'text', duration: 20,
            content: `<h2>Syllogisms — The Logic of Statements</h2>
<p>A syllogism is a form of deductive reasoning consisting of two premises and a conclusion.</p>
<h3>Types of Statements</h3>
<ul>
  <li><strong>Universal Affirmative (A):</strong> All S are P</li>
  <li><strong>Universal Negative (E):</strong> No S is P</li>
  <li><strong>Particular Affirmative (I):</strong> Some S are P</li>
  <li><strong>Particular Negative (O):</strong> Some S are not P</li>
</ul>
<h3>Venn Diagram Method</h3>
<p>Draw all possible scenarios. A conclusion is valid only if it holds in ALL possible diagrams.</p>
<div class="example-box">
  <strong>Example:</strong><br>
  All cats are animals. All animals are mammals.<br>
  Conclusion: All cats are mammals. ✓ (Universal + Universal = Universal valid)
</div>` },
        ]
      }
    ]
  },
  {
    id: 'c003',
    title: 'Verbal Excellence',
    description: 'Build strong English language skills: vocabulary, grammar, reading comprehension, and verbal reasoning.',
    category: 'verbal',
    difficulty: 'Beginner',
    instructor: 'Dr. Ananya Gupta',
    duration: '8 hours',
    tags: ['english', 'verbal', 'grammar', 'vocabulary'],
    rating: 4.6,
    enrolledCount: 3156,
    modules: [
      {
        id: 'c003m01', title: 'Vocabulary Building', lessons: [
          { id: 'c003m01l01', title: 'Power Words for Competitive Exams', type: 'text', duration: 25,
            content: `<h2>High-Frequency Vocabulary for Competitive Exams</h2>
<p>These words appear repeatedly across CAT, GMAT, GRE, and placement tests.</p>
<h3>Word List — Category: Positive Qualities</h3>
<ul>
  <li><strong>Assiduous</strong> — showing great care and effort</li>
  <li><strong>Benevolent</strong> — well-meaning and kindly</li>
  <li><strong>Candid</strong> — truthful and straightforward</li>
  <li><strong>Diligent</strong> — showing steady, careful effort</li>
  <li><strong>Eloquent</strong> — fluent or persuasive in speaking</li>
  <li><strong>Felicitous</strong> — well-chosen, pleasing</li>
  <li><strong>Gregarious</strong> — fond of company, sociable</li>
</ul>
<h3>Memory Technique: Word Association</h3>
<p class="tip-box">💡 Associate each word with a vivid image or story. "Assiduous" → imagine an ant (A) working steadily — ants are famously hardworking!</p>` },
        ]
      }
    ]
  },
  {
    id: 'c004',
    title: 'Mathematics Fundamentals',
    description: 'From algebra to calculus — build a rock-solid math foundation essential for engineering and data science.',
    category: 'math',
    difficulty: 'Intermediate',
    instructor: 'Prof. S. Krishnamurthy',
    duration: '20 hours',
    tags: ['math', 'algebra', 'calculus', 'statistics'],
    rating: 4.9,
    enrolledCount: 1876,
    modules: [
      {
        id: 'c004m01', title: 'Algebra & Equations', lessons: [
          { id: 'c004m01l01', title: 'Linear & Quadratic Equations', type: 'text', duration: 30,
            content: `<h2>Algebra Essentials</h2>
<h3>Linear Equations (ax + b = c)</h3>
<p>Isolate x: x = (c − b) / a</p>
<h3>Quadratic Equations (ax² + bx + c = 0)</h3>
<p><strong>Discriminant:</strong> D = b² − 4ac</p>
<ul>
  <li>D > 0: Two real distinct roots</li>
  <li>D = 0: One real repeated root</li>
  <li>D < 0: No real roots (complex roots)</li>
</ul>
<p><strong>Quadratic Formula:</strong> x = (−b ± √D) / 2a</p>
<p><strong>Factoring:</strong> Find a and b such that a+b=sum, a×b=product of roots</p>
<div class="example-box">
  <strong>Solve:</strong> x² − 5x + 6 = 0<br>
  Find two numbers that add to −5 and multiply to 6: −2 and −3<br>
  (x − 2)(x − 3) = 0 → x = 2 or x = 3
</div>` },
        ]
      }
    ]
  },
  {
    id: 'c005',
    title: 'Computer Science Fundamentals',
    description: 'Core CS concepts: data structures, algorithms, OS, DBMS, and networking for technical interviews.',
    category: 'cs',
    difficulty: 'Intermediate',
    instructor: 'Vikram Nair, FAANG Engineer',
    duration: '25 hours',
    tags: ['cs', 'dsa', 'algorithms', 'os', 'dbms'],
    rating: 4.9,
    enrolledCount: 4312,
    modules: [
      {
        id: 'c005m01', title: 'Data Structures Deep Dive', lessons: [
          { id: 'c005m01l01', title: 'Arrays & Linked Lists', type: 'text', duration: 35,
            content: `<h2>Data Structures — Arrays & Linked Lists</h2>
<h3>Arrays</h3>
<p>Arrays store elements in contiguous memory. Key properties:</p>
<ul>
  <li><strong>Random access:</strong> O(1) — access any element by index</li>
  <li><strong>Insertion/Deletion at middle:</strong> O(n) — must shift elements</li>
  <li><strong>Space:</strong> O(n)</li>
</ul>
<h3>Linked Lists</h3>
<p>Linked lists store elements in nodes with pointers to next node:</p>
<ul>
  <li><strong>Singly Linked:</strong> Each node → next node</li>
  <li><strong>Doubly Linked:</strong> Each node → next AND previous</li>
  <li><strong>Circular:</strong> Last node → first node</li>
</ul>
<h3>Comparison</h3>
<table>
  <tr><th>Operation</th><th>Array</th><th>Linked List</th></tr>
  <tr><td>Access</td><td>O(1)</td><td>O(n)</td></tr>
  <tr><td>Search</td><td>O(n)</td><td>O(n)</td></tr>
  <tr><td>Insert at head</td><td>O(n)</td><td>O(1)</td></tr>
  <tr><td>Delete at head</td><td>O(n)</td><td>O(1)</td></tr>
</table>
<div class="example-box">
  <strong>When to use:</strong> Arrays for random access and cache-friendly iteration; Linked lists for frequent insertions/deletions.
</div>` },
          { id: 'c005m01l02', title: 'Stacks & Queues', type: 'text', duration: 25,
            content: `<h2>Stacks & Queues</h2>
<h3>Stack (LIFO)</h3>
<p>Last In, First Out. Think of a stack of plates.</p>
<p><strong>Operations:</strong> push(x) — O(1), pop() — O(1), peek() — O(1)</p>
<p><strong>Applications:</strong> Function call management, undo operations, expression parsing, DFS traversal</p>
<h3>Queue (FIFO)</h3>
<p>First In, First Out. Think of a ticket queue.</p>
<p><strong>Operations:</strong> enqueue(x) — O(1), dequeue() — O(1), front() — O(1)</p>
<p><strong>Variants:</strong> Circular Queue, Priority Queue, Double-ended Queue (Deque)</p>
<p><strong>Applications:</strong> BFS traversal, CPU scheduling, print spooling, message queues</p>` },
        ]
      },
      {
        id: 'c005m02', title: 'Algorithm Analysis', lessons: [
          { id: 'c005m02l01', title: 'Big-O Notation & Complexity', type: 'text', duration: 30,
            content: `<h2>Algorithm Complexity Analysis</h2>
<h3>Big-O Notation</h3>
<p>Big-O describes the worst-case growth rate of an algorithm as input size n grows.</p>
<h3>Common Complexities (Best → Worst)</h3>
<ul>
  <li><code>O(1)</code> — Constant: array access, hash table lookup</li>
  <li><code>O(log n)</code> — Logarithmic: binary search, balanced BST ops</li>
  <li><code>O(n)</code> — Linear: linear search, single loop</li>
  <li><code>O(n log n)</code> — Log-linear: merge sort, heap sort</li>
  <li><code>O(n²)</code> — Quadratic: bubble sort, nested loops</li>
  <li><code>O(2ⁿ)</code> — Exponential: naive recursion, subset enumeration</li>
  <li><code>O(n!)</code> — Factorial: permutation generation, TSP brute force</li>
</ul>
<div class="tip-box">⚡ <strong>Tip:</strong> When analyzing code, each nested loop typically adds a power of n. A single loop = O(n), double nested = O(n²).</div>` },
        ]
      }
    ]
  },
  {
    id: 'c006',
    title: 'Data Science with Python',
    description: 'Learn data analysis, visualization, and machine learning fundamentals using Python and popular libraries.',
    category: 'cs',
    difficulty: 'Advanced',
    instructor: 'Dr. Meera Iyer',
    duration: '30 hours',
    tags: ['python', 'data-science', 'ml', 'pandas', 'numpy'],
    rating: 4.7,
    enrolledCount: 2134,
    modules: [
      {
        id: 'c006m01', title: 'Python for Data Analysis', lessons: [
          { id: 'c006m01l01', title: 'NumPy Essentials', type: 'text', duration: 40,
            content: `<h2>NumPy — Numerical Computing with Python</h2>
<p>NumPy is the foundation of scientific computing in Python. It provides fast, vectorized array operations.</p>
<h3>Core Concepts</h3>
<pre><code>import numpy as np

# Create arrays
a = np.array([1, 2, 3, 4, 5])
matrix = np.array([[1, 2], [3, 4]])

# Array operations
a * 2           # [2, 4, 6, 8, 10] — vectorized
np.sum(a)       # 15
np.mean(a)      # 3.0
np.std(a)       # 1.414...

# Reshaping
a.reshape(5, 1) # Column vector
</code></pre>
<h3>Broadcasting</h3>
<p>NumPy automatically expands arrays to compatible shapes for element-wise operations — no explicit loops needed.</p>` },
        ]
      }
    ]
  },
  {
    id: 'c007',
    title: 'Web Development Full Stack',
    description: 'Build modern web apps with HTML, CSS, JavaScript, and understand the complete request-response cycle.',
    category: 'cs',
    difficulty: 'Intermediate',
    instructor: 'Arjun Kapoor, Senior Dev',
    duration: '28 hours',
    tags: ['html', 'css', 'javascript', 'web', 'frontend'],
    rating: 4.8,
    enrolledCount: 5621,
    modules: [
      {
        id: 'c007m01', title: 'HTML & CSS Mastery', lessons: [
          { id: 'c007m01l01', title: 'Semantic HTML5', type: 'text', duration: 25,
            content: `<h2>Semantic HTML5</h2>
<p>Semantic HTML uses meaningful tags that describe content purpose, improving accessibility and SEO.</p>
<h3>Key Semantic Elements</h3>
<ul>
  <li><code>&lt;header&gt;</code> — Page or section header</li>
  <li><code>&lt;nav&gt;</code> — Navigation links</li>
  <li><code>&lt;main&gt;</code> — Primary content</li>
  <li><code>&lt;article&gt;</code> — Self-contained content</li>
  <li><code>&lt;section&gt;</code> — Thematic grouping</li>
  <li><code>&lt;aside&gt;</code> — Sidebar content</li>
  <li><code>&lt;footer&gt;</code> — Page or section footer</li>
</ul>
<p class="tip-box">💡 <strong>Why it matters:</strong> Screen readers use semantic elements to help visually impaired users navigate. Search engines use them to understand content structure.</p>` },
        ]
      }
    ]
  },
  {
    id: 'c008',
    title: 'Interview Preparation Bootcamp',
    description: 'End-to-end preparation for technical and HR interviews at top companies — coding, system design, and behavioural.',
    category: 'cs',
    difficulty: 'Advanced',
    instructor: 'Preethi Nambiar, ex-Google',
    duration: '35 hours',
    tags: ['interview', 'placement', 'system-design', 'coding'],
    rating: 4.9,
    enrolledCount: 6743,
    modules: [
      {
        id: 'c008m01', title: 'Coding Interview Strategies', lessons: [
          { id: 'c008m01l01', title: 'Problem-Solving Framework', type: 'text', duration: 30,
            content: `<h2>The 5-Step Problem-Solving Framework</h2>
<p>Top candidates distinguish themselves not just by knowing algorithms, but by how they approach problems methodically.</p>
<ol>
  <li><strong>Understand</strong> — Read carefully, ask clarifying questions, identify edge cases</li>
  <li><strong>Examples</strong> — Work through 2-3 examples manually on paper</li>
  <li><strong>Approach</strong> — Discuss brute force first, then optimize. State complexity</li>
  <li><strong>Code</strong> — Write clean, modular code; narrate your thinking</li>
  <li><strong>Test</strong> — Walk through your code with examples; check edge cases</li>
</ol>
<h3>Common Patterns to Recognize</h3>
<ul>
  <li>Two Pointers — sorted arrays, palindromes</li>
  <li>Sliding Window — substring problems, contiguous subarrays</li>
  <li>Binary Search — sorted search spaces</li>
  <li>DFS/BFS — graph/tree traversal, connectivity</li>
  <li>Dynamic Programming — optimal substructure, overlapping subproblems</li>
</ul>` },
        ]
      }
    ]
  },
  {
    id: 'c009',
    title: 'Statistics & Probability',
    description: 'Master probability theory, descriptive statistics, distributions, and inferential statistics for data-driven careers.',
    category: 'math',
    difficulty: 'Intermediate',
    instructor: 'Dr. Lakshmi Venkat',
    duration: '18 hours',
    tags: ['statistics', 'probability', 'data', 'math'],
    rating: 4.6,
    enrolledCount: 1543,
    modules: [
      {
        id: 'c009m01', title: 'Probability Foundations', lessons: [
          { id: 'c009m01l01', title: 'Basic Probability Concepts', type: 'text', duration: 30,
            content: `<h2>Probability Foundations</h2>
<h3>Core Definitions</h3>
<ul>
  <li><strong>Sample Space (S):</strong> Set of all possible outcomes</li>
  <li><strong>Event (E):</strong> A subset of the sample space</li>
  <li><strong>Probability:</strong> P(E) = Favorable outcomes / Total outcomes, 0 ≤ P(E) ≤ 1</li>
</ul>
<h3>Key Rules</h3>
<ul>
  <li><strong>Addition Rule:</strong> P(A∪B) = P(A) + P(B) − P(A∩B)</li>
  <li><strong>Multiplication Rule:</strong> P(A∩B) = P(A) × P(B|A)</li>
  <li><strong>For Independent Events:</strong> P(A∩B) = P(A) × P(B)</li>
  <li><strong>Complement:</strong> P(A') = 1 − P(A)</li>
</ul>
<h3>Bayes' Theorem</h3>
<p>P(A|B) = P(B|A) × P(A) / P(B)</p>
<p>Used in medical testing, spam filtering, and Bayesian ML.</p>` },
        ]
      }
    ]
  },
  {
    id: 'c010',
    title: 'General Knowledge & Current Affairs',
    description: 'Stay updated with world events, Indian history, geography, science, and polity for government exams.',
    category: 'aptitude',
    difficulty: 'Beginner',
    instructor: 'Suresh Babu, IAS Coach',
    duration: '15 hours',
    tags: ['gk', 'current-affairs', 'government', 'history'],
    rating: 4.5,
    enrolledCount: 7823,
    modules: [
      {
        id: 'c010m01', title: 'Indian History & Culture', lessons: [
          { id: 'c010m01l01', title: 'Ancient India — Indus Valley to Maurya', type: 'text', duration: 35,
            content: `<h2>Ancient Indian Civilizations</h2>
<h3>Indus Valley Civilization (3300–1300 BCE)</h3>
<p>One of the world's earliest urban civilizations, centered in modern-day Pakistan and northwest India.</p>
<ul>
  <li><strong>Major Sites:</strong> Mohenjo-daro, Harappa, Lothal, Dholavira</li>
  <li><strong>Key Features:</strong> Grid-planned cities, advanced drainage, standardized weights</li>
  <li><strong>Decline:</strong> Disputed — possibly climate change, Aryan migration, or river changes</li>
</ul>
<h3>Vedic Period (1500–500 BCE)</h3>
<p>Composition of the four Vedas (Rigveda, Samaveda, Yajurveda, Atharvaveda) — foundational Hindu texts.</p>
<h3>Mauryan Empire (322–185 BCE)</h3>
<ul>
  <li>Founded by Chandragupta Maurya with guidance from Chanakya (Arthashastra)</li>
  <li>Ashoka the Great — converted to Buddhism after Kalinga War (261 BCE)</li>
  <li>Rock and Pillar Edicts spread Dhamma across the empire</li>
</ul>` },
        ]
      }
    ]
  }
];
