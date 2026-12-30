import {
  PracticeQuestionItem,
  PriorityQuestionMeta,
  QuickRevisionModule,
} from "../../../../types/study";

export const unit1PriorityQuestions: PriorityQuestionMeta[] = [
  {
    id: "pq-u1-1",
    question:
      "State and explain the Master Theorem. Solve: (i) T(n) = 3T(n/4) + cn² (Recursion Tree), (ii) T(n) = n + 2T(n/2) (Iteration), (iii) T(n) = T(n-1) + n⁴, (iv) T(n) = T(n/4) + T(n/2) + n².",
    marks: 7,
    priority: "Very Important",
    pyqStatus: "Actual PYQ",
    yearIfVerified: "KCS503 2021-22 & 2022-23 (10M) · BCS503 2024-25 (7M)",
    relevantTopic: "Topic 2 · Recurrence Relations & Master Theorem",
    whyImportant:
      "Highest-frequency numerical question in Unit 1 across almost every AKTU examination session.",
    linkedAnswerId: "u1-master-recurrences",
  },
  {
    id: "pq-u1-2",
    question:
      "Write the Counting Sort algorithm and illustrate its operation on A = {2, 5, 3, 0, 2, 3, 0, 3}. Analyze time, space complexity, and stability.",
    marks: 7,
    priority: "Very Important",
    pyqStatus: "Actual PYQ",
    yearIfVerified: "KCS503 2023-24 & 2022-23 · 10 Marks (7M eq.)",
    relevantTopic: "Topic 5 · Sorting in Linear Time",
    whyImportant:
      "Exact verified numerical PYQ repeated in consecutive sessions; very easy full-scoring 7-mark problem.",
    linkedAnswerId: "u1-counting-sort-pyq",
  },
  {
    id: "pq-u1-3",
    question:
      "Write the Merge Sort algorithm, prove its worst-case time complexity, and sort the sequence {23, 11, 5, 15, 68, 31, 4, 17}.",
    marks: 7,
    priority: "Very Important",
    pyqStatus: "Actual PYQ",
    yearIfVerified: "KCS503 2021-22, 2022-23 & 2023-24 · 10 Marks (7M eq.)",
    relevantTopic: "Topic 4 · Merge Sort",
    whyImportant:
      "Repeated verbatim in three separate AKTU years; combines algorithm, Master Theorem proof, and tree trace.",
    linkedAnswerId: "u1-mergesort-pyq",
  },
  {
    id: "pq-u1-4",
    question:
      "Write the Quick-Sort and PARTITION algorithms and derive its best-case, average-case, and worst-case time complexities.",
    marks: 7,
    priority: "Very Important",
    pyqStatus: "Actual PYQ",
    yearIfVerified: "BCS503 2024-25 Pattern · 7 Marks",
    relevantTopic: "Topic 3 · Quick Sort",
    whyImportant:
      "Core Divide & Conquer derivation distinguishing balanced O(n log n) splits from skewed O(n²) splits.",
    linkedAnswerId: "u1-quicksort-analysis",
  },
  {
    id: "pq-u1-5",
    question:
      "Define Big-O (O), Omega (Ω), Theta (Θ), Little-o (o), and Little-omega (ω) notations with graphs, prove bounds for f(n) = 3n + 2, and rank standard growth functions.",
    marks: 7,
    priority: "Very Important",
    pyqStatus: "Actual PYQ",
    yearIfVerified: "BCS503 2024-25 Pattern · 7 Marks",
    relevantTopic: "Topic 2 · Growth of Functions",
    whyImportant:
      "Tests mathematical rigor of CO1/CO3 and appears regularly in Section B/C.",
    linkedAnswerId: "u1-asymptotic-notations",
  },
  {
    id: "pq-u1-6",
    question:
      "What is a stable sorting algorithm? Classify sorting algorithms into stable vs unstable, compare Shell/Quick/Merge/Heap/Linear sorts, and prove the Ω(n log n) lower bound.",
    marks: 7,
    priority: "Important",
    pyqStatus: "Actual PYQ",
    yearIfVerified: "KCS503 2023-24 (Stability) + Core Syllabus",
    relevantTopic: "Topic 4 · Comparison of Sorting Algorithms",
    whyImportant:
      "Combines verified 2023-24 stability question with complete sorting comparison and decision tree lower bound.",
    linkedAnswerId: "u1-sorting-comparison-lower-bound",
  },
  {
    id: "pq-u1-7",
    question:
      "Explain Binary Max-Heap, MAX-HEAPIFY, BUILD-MAX-HEAP, and HEAPSORT algorithms. Prove O(n log n) time complexity and trace an array.",
    marks: 7,
    priority: "Important",
    pyqStatus: "Predicted",
    yearIfVerified: "2M PYQ Derivation + 7M Numerical Trend",
    relevantTopic: "Topic 4 · Heap Sort",
    whyImportant:
      "Heap Sort complexity is a frequent Section A PYQ and a prime candidate for 7-mark heap construction traces.",
    linkedAnswerId: "u1-heapsort-complete",
  },
  {
    id: "pq-u1-8",
    question:
      "Explain Radix Sort and Bucket Sort for linear-time sorting with algorithms, trace, and linear-time conditions.",
    marks: 7,
    priority: "Important",
    pyqStatus: "Predicted",
    yearIfVerified: "Core Linear Sorting Syllabus",
    relevantTopic: "Topic 5 · Sorting in Linear Time",
    whyImportant:
      "Complements Counting Sort under 'Sorting in Linear Time' when multi-digit or floating-point keys appear.",
    linkedAnswerId: "u1-radix-bucket-sort",
  },
  {
    id: "pq-u1-9",
    question:
      "What is an algorithm? Explain RAM model analysis, Time & Space Complexity, and Best/Average/Worst-case analysis with examples.",
    marks: 7,
    priority: "Important",
    pyqStatus: "Predicted",
    yearIfVerified: "Core CO1 & CO2 Syllabus",
    relevantTopic: "Topic 1 · Algorithms & Complexity",
    whyImportant:
      "Foundational theory question covering the opening Unit 1 keywords.",
    linkedAnswerId: "u1-analyzing-complexity",
  },
  {
    id: "pq-u1-10",
    question:
      "Explain Performance Measurements: A Priori vs A Posteriori analysis, step-count method, and Time-Space Tradeoffs.",
    marks: 7,
    priority: "Important",
    pyqStatus: "Predicted",
    yearIfVerified: "Named Unit 1 Syllabus Topic",
    relevantTopic: "Topic 1 · Performance Measurements",
    whyImportant:
      "Covers the explicitly named syllabus topic 'Performance Measurements' often tested conceptually.",
    linkedAnswerId: "u1-performance-measurements",
  },
  {
    id: "pq-u1-11",
    question:
      "Explain Shell Sort algorithm, sort {35, 33, 42, 10, 14, 19, 27, 44} using Shell's gap sequence, and analyze complexity.",
    marks: 7,
    priority: "Additional",
    pyqStatus: "Predicted",
    yearIfVerified: "Official Syllabus Coverage",
    relevantTopic: "Topic 3 · Shell Sort",
    whyImportant:
      "Explicitly listed in Unit 1 syllabus; needed for full coverage and sorting comparisons.",
    linkedAnswerId: "u1-shell-sort",
  },
  {
    id: "pq-u1-12",
    question:
      "Explain Order Statistics and show how RANDOMIZED-SELECT finds the i-th smallest element in expected O(n) time.",
    marks: 7,
    priority: "Additional",
    pyqStatus: "Predicted",
    yearIfVerified: "Official Syllabus Coverage",
    relevantTopic: "Topic 5 · Order Statistics",
    whyImportant:
      "Covers the 'Order Statistics' phrase in Unit 1 syllabus.",
    linkedAnswerId: "u1-order-statistics-select",
  },
];

export const unit1QuickRevision: QuickRevisionModule = {
  definitions: [
    {
      term: "Algorithm",
      summary:
        "Finite sequence of unambiguous steps satisfying Input, Output, Definiteness, Finiteness, and Effectiveness.",
      hinglishCue: "Finite steps + clear instructions + sure termination.",
    },
    {
      term: "Big-O (O)",
      summary: "Upper bound: f(n) ≤ c·g(n) for all n ≥ n₀ (worst-case guarantee).",
      hinglishCue: "Zyada se zyada itna time (≤).",
    },
    {
      term: "Big-Omega (Ω)",
      summary: "Lower bound: f(n) ≥ c·g(n) for all n ≥ n₀ (minimum work required).",
      hinglishCue: "Kam se kam itna time (≥).",
    },
    {
      term: "Big-Theta (Θ)",
      summary: "Tight bound: c₁·g(n) ≤ f(n) ≤ c₂·g(n) for all n ≥ n₀.",
      hinglishCue: "Upper aur lower dono same (=).",
    },
    {
      term: "Stable Sort",
      summary: "Equal keys maintain their original relative order after sorting.",
      hinglishCue: "Merge, Counting, Radix, Insertion stable; Quick, Heap, Shell unstable.",
    },
    {
      term: "In-Place Sort",
      summary: "Uses at most O(1) auxiliary space (or O(log n) recursion stack) without an O(n) copy array.",
      hinglishCue: "Quick, Heap, Shell in-place hain; Merge aur Counting nahi.",
    },
    {
      term: "Order Statistic",
      summary: "The i-th smallest element in a collection of n items (1st = min, n-th = max).",
      hinglishCue: "Bina sort kiye RANDOMIZED-SELECT se expected O(n) me milta hai.",
    },
  ],
  shortNotes: [
    {
      title: "Master Theorem Quick Check (T(n) = aT(n/b) + f(n))",
      points: [
        "Compute watershed exponent p = log_b(a) and compare f(n) vs n^p.",
        "Case 1: f(n) smaller by n^ε → Θ(n^p).",
        "Case 2: f(n) = Θ(n^p · log^k n) → Θ(n^p · log^(k+1) n).",
        "Case 3: f(n) larger by n^ε AND a·f(n/b) ≤ c·f(n) (c < 1) → Θ(f(n)).",
      ],
    },
    {
      title: "Comparison Sort Lower Bound",
      points: [
        "n! possible input permutations require a binary decision tree with ≥ n! leaves.",
        "Height h satisfies 2^h ≥ n! ⇒ h ≥ log₂(n!) = Ω(n log n).",
        "Only non-comparison sorts (Counting, Radix, Bucket) achieve O(n) under key assumptions.",
      ],
    },
    {
      title: "A Priori vs A Posteriori",
      points: [
        "A Priori: Mathematical, RAM-model, hardware-independent asymptotic bounds.",
        "A Posteriori: Empirical profiling of implemented code in milliseconds and MB RAM.",
      ],
    },
  ],
  differences: [
    {
      id: "cmp-all-sorts",
      title: "Master Comparison Table of All Unit 1 Sorting Algorithms",
      subtitle: "Must-memorize table for 7-mark comparison questions & MCQs/Section A.",
      headers: ["Algorithm", "Best", "Average", "Worst", "Extra Space", "In-Place", "Stable"],
      rows: [
        ["Shell Sort", "O(n log n)", "O(n^1.3–1.5)", "O(n²) / O(n^1.5)", "O(1)", "Yes", "No"],
        ["Quick Sort", "Θ(n log n)", "Θ(n log n)", "Θ(n²)", "O(log n) stack", "Yes", "No"],
        ["Merge Sort", "Θ(n log n)", "Θ(n log n)", "Θ(n log n)", "Θ(n)", "No", "Yes"],
        ["Heap Sort", "Θ(n log n)", "Θ(n log n)", "Θ(n log n)", "O(1)", "Yes", "No"],
        ["Counting Sort", "Θ(n + k)", "Θ(n + k)", "Θ(n + k)", "Θ(n + k)", "No", "Yes"],
        ["Radix Sort", "Θ(d(n+k))", "Θ(d(n+k))", "Θ(d(n+k))", "Θ(n + k)", "No", "Yes"],
        ["Bucket Sort", "Θ(n + k)", "Θ(n + k)", "Θ(n²)", "Θ(n + k)", "No", "Yes"],
      ],
    },
    {
      id: "cmp-quick-merge",
      title: "Quick Sort vs Merge Sort",
      headers: ["Basis", "Quick Sort", "Merge Sort"],
      rows: [
        ["Main Work Step", "Partitioning BEFORE recursive calls (Divide-heavy)", "Merging AFTER recursive calls (Combine-heavy)"],
        ["Worst-Case Time", "Θ(n²) on already sorted array (fixed pivot)", "Θ(n log n) guaranteed for all inputs"],
        ["Auxiliary Space", "O(log n) best / O(n) worst stack; no temp array", "Θ(n) temporary arrays L and R"],
        ["Stability", "Unstable", "Stable (via L[i] <= R[j])"],
        ["Best Suited For", "In-memory arrays (excellent cache locality)", "Linked lists & External disk sorting"],
      ],
    },
    {
      id: "cmp-merge-heap",
      title: "Merge Sort vs Heap Sort",
      headers: ["Basis", "Merge Sort", "Heap Sort"],
      rows: [
        ["Strategy", "Divide and Conquer", "Binary Max-Heap selection"],
        ["Worst-Case Time", "Θ(n log n)", "Θ(n log n)"],
        ["Extra Memory", "Θ(n) (Not In-Place)", "O(1) (Strictly In-Place)"],
        ["Stability", "Stable", "Unstable"],
      ],
    },
    {
      id: "cmp-linear-sorts",
      title: "Counting Sort vs Radix Sort vs Bucket Sort",
      headers: ["Basis", "Counting Sort", "Radix Sort", "Bucket Sort"],
      rows: [
        ["Input Assumption", "Small non-negative integers [0..k]", "d-digit keys in base k", "Real values uniform in [0, 1)"],
        ["Time Complexity", "Θ(n + k)", "Θ(d(n + k))", "Avg Θ(n), Worst Θ(n²)"],
        ["Core Mechanism", "Frequency count + prefix sum", "LSD → MSD stable passes", "Scatter into n buckets + Insertion Sort"],
      ],
    },
  ],
  terminology: [
    { term: "RAM Model", meaning: "Single-processor abstract machine where each primitive instruction executes in O(1) time." },
    { term: "Loop Invariant", meaning: "Condition true at Initialization, Maintenance, and Termination to prove algorithm correctness." },
    { term: "Lomuto Partition", meaning: "Single-pointer scan partitioning around A[high] pivot in Θ(n) time." },
    { term: "MAX-HEAPIFY", meaning: "O(log n) sift-down procedure restoring Max-Heap property at node i." },
    { term: "BUILD-MAX-HEAP", meaning: "Bottom-up construction of Max-Heap from index ⌊n/2⌋ down to 1 in tight Θ(n) time." },
    { term: "Decision Tree", meaning: "Binary tree capturing every possible sequence of comparisons performed by a sorting algorithm." },
    { term: "Prefix Sum (Counting)", meaning: "Cumulative sum C[i] storing count of elements ≤ i for direct output placement." },
    { term: "Median-of-Medians", meaning: "Deterministic pivot selection yielding worst-case O(n) selection." },
  ],
  formulas: [
    {
      name: "Space Complexity",
      expression: "S(P) = c + S_p(I)",
      variables: "c = fixed static space, S_p(I) = dynamic/stack space",
      usage: "Memory analysis of iterative vs recursive algorithms",
    },
    {
      name: "Master Theorem Watershed",
      expression: "Compare f(n) vs n^(log_b a)",
      variables: "a = subproblems (≥1), b = shrink factor (>1)",
      usage: "T(n) = aT(n/b) + f(n) recurrences",
    },
    {
      name: "Decreasing Geometric Series",
      expression: "Σ(i=0 to ∞) r^i = 1 / (1 - r)   for |r| < 1",
      variables: "r = level cost ratio across recursion tree",
      usage: "Solves T(n) = 3T(n/4) + cn² and T(n) = T(n/4) + T(n/2) + n²",
    },
    {
      name: "1-Based Heap Indices",
      expression: "PARENT(i) = ⌊i/2⌋, LEFT(i) = 2i, RIGHT(i) = 2i + 1",
      variables: "i = node index from 1 to n; leaves start at ⌊n/2⌋ + 1",
      usage: "MAX-HEAPIFY & BUILD-MAX-HEAP",
    },
    {
      name: "Comparison Sort Lower Bound",
      expression: "h ≥ log₂(n!) = Ω(n log n)",
      variables: "h = decision tree height (worst-case comparisons)",
      usage: "Proving optimality of Merge Sort & Heap Sort",
    },
    {
      name: "Simultaneous Min & Max",
      expression: "3⌊n / 2⌋ comparisons",
      variables: "Pairwise processing reduces 2n - 2 down to 1.5n",
      usage: "Order statistics optimization",
    },
  ],
  keyDiagrams: [
    {
      id: "asymptotic-bounds",
      title: "O, Ω, Θ Curves",
      takeaway: "Always label n₀ threshold and bounding functions c·g(n).",
    },
    {
      id: "quicksort-trees",
      title: "Quick Sort Best vs Worst Trees",
      takeaway: "Balanced height log₂n gives n log n; skewed height n gives n².",
    },
    {
      id: "mergesort-pyq-tree",
      title: "Merge Sort Split & Merge Tree",
      takeaway: "Shows exact divide-combine trace on {23, 11, 5, 15, 68, 31, 4, 17}.",
    },
    {
      id: "counting-sort-pipeline",
      title: "Counting Sort Prefix Pipeline",
      takeaway: "Input → Frequency → Prefix Sum → Backward Stable Placement.",
    },
  ],
  rememberPoints: [
    "In Counting Sort, NEVER forget the backward loop (`for j = n downto 1`); forward scan sorts values but destroys stability.",
    "In Master Theorem Case 3, ALWAYS write and verify the regularity condition `a·f(n/b) ≤ c·f(n)` for some `c < 1`.",
    "BUILD-MAX-HEAP runs in O(n) linear time, NOT O(n log n) — explain why (half the nodes are height 0 leaves) if asked.",
    "Merge Sort uses `L[i] <= R[j]` (with equality!) to remain stable; Quick Sort and Heap Sort are NOT stable.",
    "When tracing Merge Sort or Counting Sort on AKTU exams, show intermediate array states clearly — neat step-by-step tracing secures 100% numerical credit.",
    "For T(n) = T(n/4) + T(n/2) + n², do NOT blindly force Master Theorem (subproblem sizes differ); use Recursion Tree and sum level ratios.",
  ],
};

export const unit1Practice: PracticeQuestionItem[] = [
  {
    id: "pr-u1-1",
    category: "Top 10",
    question:
      "Solve the following recurrences cleanly: (a) T(n) = 3T(n/4) + cn² (Recursion Tree), (b) T(n) = n + 2T(n/2) with T(1) = 1 (Iteration), (c) T(n) = T(n/4) + T(n/2) + n².",
    marks: 7,
    priority: "Very Important",
    origin: "Actual PYQ",
    examReference: "KCS503 2021-22 & 2022-23",
    topicTitle: "Recurrence Relations",
    answerOutline: [
      "Draw 3 levels of the recursion tree showing node sizes and per-level sums.",
      "Identify geometric ratio r = 3/16 (< 1) for (a) and r = 5/16 (< 1) for (c) → root dominates Θ(n²).",
      "Expand (b) up to k = log₂ n steps until T(1) = 1 → Θ(n log n).",
    ],
    hinglishHint:
      "Teeno parts alag methods se solve karne ko kaha gaya hai — level-wise sum likhna aur GP ratio r < 1 dikhana sabse zaroori hai.",
    linkedAnswerId: "u1-master-recurrences",
  },
  {
    id: "pr-u1-2",
    category: "Top 10",
    question:
      "Write Counting Sort algorithm and illustrate step-by-step sorting on A = {2, 5, 3, 0, 2, 3, 0, 3}. Also state its time complexity and stability property.",
    marks: 7,
    priority: "Very Important",
    origin: "Actual PYQ",
    examReference: "KCS503 2023-24",
    topicTitle: "Counting Sort",
    answerOutline: [
      "Write COUNTING-SORT(A, B, k) pseudocode with backward loop.",
      "Compute Frequency C = [2, 0, 2, 3, 0, 1] and Prefix Sum C = [2, 2, 4, 7, 7, 8].",
      "Trace all 8 placements j = 8 down to 1 to obtain B = [0, 0, 2, 2, 3, 3, 3, 5].",
    ],
    hinglishHint:
      "Prefix sum array galat hua to poora output B galat ho jayega — C[5] hamesha total array length n (= 8) ke barabar hona chahiye, wahan check kar lena!",
    linkedAnswerId: "u1-counting-sort-pyq",
  },
  {
    id: "pr-u1-3",
    category: "Top 10",
    question:
      "Write Merge Sort algorithm, prove its worst-case time complexity using Master Theorem, and sort {23, 11, 5, 15, 68, 31, 4, 17}.",
    marks: 7,
    priority: "Very Important",
    origin: "Actual PYQ",
    examReference: "KCS503 2021-22 & 2022-23",
    topicTitle: "Merge Sort",
    answerOutline: [
      "Write MERGE-SORT and MERGE pseudocode.",
      "Derive T(n) = 2T(n/2) + Θ(n) → Θ(n log n) via Master Case 2.",
      "Draw full split-and-merge binary tree for the 8 elements.",
    ],
    hinglishHint:
      "Tree draw karte waqt pehle top-down halves aur phir bottom-up sorted merges arrows ke sath dikhao.",
    linkedAnswerId: "u1-mergesort-pyq",
  },
  {
    id: "pr-u1-4",
    category: "Top 10",
    question:
      "Write Quick-Sort PARTITION algorithm and derive best-case, average-case, and worst-case time complexities.",
    marks: 7,
    priority: "Very Important",
    origin: "Actual PYQ",
    examReference: "BCS503 2024-25 Pattern",
    topicTitle: "Quick Sort",
    answerOutline: [
      "Write Lomuto PARTITION and QUICKSORT.",
      "Best case T(n) = 2T(n/2) + Θ(n) → Θ(n log n); Worst case T(n) = T(n-1) + Θ(n) → Θ(n²).",
      "Draw balanced vs skewed recursion trees and trace on a small array.",
    ],
    hinglishHint:
      "Best vs Worst ke dono trees aur average case me constant-ratio split (jaise 9:1) ka logic zaroor likho.",
    linkedAnswerId: "u1-quicksort-analysis",
  },
  {
    id: "pr-u1-5",
    category: "Top 10",
    question:
      "Define O, Ω, Θ, o, and ω notations with graphs. Evaluate tight bounds for f(n) = 3n + 2 and rank: n!, 2^n, n log n, log n, n², log(log n), n.",
    marks: 7,
    priority: "Very Important",
    origin: "Actual PYQ",
    examReference: "BCS503 2024-25 Pattern",
    topicTitle: "Growth of Functions",
    answerOutline: [
      "Write formal definitions with constants c, c₁, c₂, n₀ and limits for o, ω.",
      "Draw 3 clean graphs marking n₀.",
      "Show 3n ≤ 3n + 2 ≤ 4n for n ≥ 2 and ascending order ranking.",
    ],
    hinglishHint:
      "3n+2 me c1=3, c2=4, n0=2 dikhana bilkul exact aur clean hai.",
    linkedAnswerId: "u1-asymptotic-notations",
  },
  {
    id: "pr-u1-6",
    category: "PYQ-Based",
    question:
      "Explain Counting Sort algorithm and trace it on the second verified AKTU array: A = {0, 1, 3, 0, 3, 2, 4, 5, 2, 4, 6, 2, 2, 3}.",
    marks: 7,
    priority: "Very Important",
    origin: "Actual PYQ",
    examReference: "KCS503 2022-23 Section C",
    topicTitle: "Counting Sort (2022-23 Variant)",
    answerOutline: [
      "Here n = 14 and max k = 6.",
      "Frequency C[0..6] = [2, 1, 4, 3, 2, 1, 1] (verify sum = 14).",
      "Prefix Sum C[0..6] = [2, 3, 7, 10, 12, 13, 14].",
      "Scan j = 14 down to 1 to produce [0, 0, 1, 2, 2, 2, 2, 3, 3, 3, 4, 4, 5, 6].",
    ],
    hinglishHint:
      "Har value ki count check karo: 0(2), 1(1), 2(4), 3(3), 4(2), 5(1), 6(1) → total 2+1+4+3+2+1+1 = 14! Sum match hote hi half battle won!",
    linkedAnswerId: "u1-counting-sort-pyq",
  },
  {
    id: "pr-u1-7",
    category: "Top 10",
    question:
      "What is a stable sorting algorithm? List stable vs unstable sorting algorithms with reasoning, and prove the Ω(n log n) lower bound for comparison-based sorting.",
    marks: 7,
    priority: "Important",
    origin: "Actual PYQ",
    examReference: "KCS503 2023-24 + Comparison Bound",
    topicTitle: "Comparison of Sorting Algorithms",
    answerOutline: [
      "Define stability with equal-key preservation example.",
      "Classify Merge/Counting/Radix/Insertion (stable) vs Quick/Heap/Shell/Selection (unstable).",
      "Draw decision tree and prove 2^h ≥ n! ⇒ h = Ω(n log n).",
    ],
    hinglishHint:
      "Stability table aur 2^h >= n! proof dono ko 1 answer me cleanly merge karo.",
    linkedAnswerId: "u1-sorting-comparison-lower-bound",
  },
  {
    id: "pr-u1-8",
    category: "Top 10",
    question:
      "Write BUILD-MAX-HEAP and HEAPSORT algorithms. Prove why BUILD-MAX-HEAP takes O(n) while HEAPSORT takes O(n log n), and sort A = {4, 10, 3, 5, 1}.",
    marks: 7,
    priority: "Important",
    origin: "Predicted",
    topicTitle: "Heap Sort",
    answerOutline: [
      "State 1-based PARENT/LEFT/RIGHT index formulas.",
      "Write MAX-HEAPIFY, BUILD-MAX-HEAP, HEAPSORT.",
      "Build heap [10, 5, 3, 4, 1] and trace 4 extractions to [1, 3, 4, 5, 10].",
    ],
    hinglishHint:
      "Heap tree aur array representation dono side-by-side dikhao.",
    linkedAnswerId: "u1-heapsort-complete",
  },
  {
    id: "pr-u1-9",
    category: "Top 10",
    question:
      "Explain Radix Sort and Bucket Sort with algorithms, trace Radix Sort on {329, 457, 657, 839, 436, 720, 355}, and mention when each achieves O(n) time.",
    marks: 7,
    priority: "Important",
    origin: "Predicted",
    topicTitle: "Linear-Time Sorting",
    answerOutline: [
      "Explain LSD-to-MSD digit passes using stable Counting Sort.",
      "Show Ones, Tens, and Hundreds pass columns.",
      "State Θ(d(n+k)) for Radix and uniform-[0,1) assumption for Bucket Sort.",
    ],
    hinglishHint:
      "Column format me 3 passes dikhana sabse saaf tareeka hai.",
    linkedAnswerId: "u1-radix-bucket-sort",
  },
  {
    id: "pr-u1-10",
    category: "Top 10",
    question:
      "Explain Algorithm Analysis (RAM model, Best/Avg/Worst) and Performance Measurements (A Priori vs A Posteriori, Step-Count Table, Time-Space Tradeoff).",
    marks: 7,
    priority: "Important",
    origin: "Predicted",
    topicTitle: "Algorithms & Performance Measurements",
    answerOutline: [
      "Define algorithm + 5 Knuth properties + RAM model.",
      "Contrast A Priori asymptotic bounds with A Posteriori clock profiling.",
      "Provide a step-count table and Best/Avg/Worst derivation for Linear Search.",
    ],
    hinglishHint:
      "Step-count table aur A Priori vs A Posteriori difference zaroor likhna.",
    linkedAnswerId: "u1-performance-measurements",
  },
  {
    id: "pr-u1-11",
    category: "Concept-Based",
    question:
      "Solve using Master Theorem where applicable and Recursion Tree where Master Theorem fails: (i) T(n) = 9T(n/3) + n, (ii) T(n) = 5T(n/4) + n², (iii) T(n) = 2T(n/2) + n log n.",
    marks: 7,
    priority: "Important",
    origin: "Practice",
    examReference: "BCS503 Practice Drill",
    topicTitle: "Master Theorem Edge Cases",
    answerOutline: [
      "(i) a=9, b=3 → n^(log₃ 9)=n², f(n)=n=O(n^(2-1)) → Master Case 1 → Θ(n²).",
      "(ii) a=5, b=4 → n^(log₄ 5)≈n^1.16, f(n)=n² → check regularity 5(n/4)²=(5/16)n² ≤ c·n² → Master Case 3 → Θ(n²).",
      "(iii) a=2, b=2 → n^1=n, f(n)=n log¹ n → Master Case 2 (k=1) → Θ(n log² n).",
    ],
    hinglishHint:
      "Teeno parts Master Theorem ke Case 1, Case 3 aur generalized Case 2 (k=1) ke best examples hain!",
    linkedAnswerId: "u1-master-recurrences",
  },
  {
    id: "pr-u1-12",
    category: "Self-Assessment",
    question:
      "Compare Shell Sort and Quick Sort, and explain how RANDOMIZED-SELECT finds the median in O(n) expected time without sorting the entire array.",
    marks: 7,
    priority: "Additional",
    origin: "Practice",
    topicTitle: "Shell Sort & Order Statistics",
    answerOutline: [
      "Contrast diminishing-increment Insertion Sort (Shell) with Divide & Conquer Partition (Quick).",
      "Write RANDOMIZED-SELECT recursing on only one side of pivot rank k.",
      "Prove T(n) = T(n/2) + Θ(n) = Θ(n) via Master Theorem Case 3.",
    ],
    hinglishHint:
      "Quick Sort me 2 recursive calls hote hain (2T(n/2)+n → n log n), jabki Select me sirf 1 recursive call (T(n/2)+n → n) hota hai!",
    linkedAnswerId: "u1-order-statistics-select",
  },
];

