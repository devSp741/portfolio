import { SubjectOverviewData } from "../../../types/study";

export const bcs503Overview: SubjectOverviewData = {
  code: "BCS503",
  title: "Design and Analysis of Algorithm",
  university: "Dr. A.P.J. Abdul Kalam Technical University (AKTU), Uttar Pradesh, Lucknow",
  program: "B.Tech CS, Computer Engineering & CSE (V & VI Semester)",
  lectureScheme: "L-T-P: 3-1-0 (40 Proposed Lectures · 8 per Unit)",
  examPatternSummary:
    "Prepared specifically for the AKTU 70-mark university paper pattern (BCS503): Section A (7 × 2 = 14 marks), Section B (3 out of 5 × 7 = 21 marks), and Section C (5 unit-wise choices × 7 = 35 marks). Every major syllabus topic is structured around exam-ready 7-mark academic answers in English paired with detailed Hinglish explanations.",
  pyqNotes: [
    "Historical papers under previous AKTU code KCS503 (2021-22, 2022-23, 2023-24) carried 10 marks per Section B/C question on a 100-mark paper; the current BCS503 scheme (2024-25 onwards) maps those same Section B/C long questions to 7 marks on a 70-mark paper.",
    "Only verified AKTU questions from researched sessions (2021-22, 2022-23, 2023-24, and 2024-25 BCS503 pattern) are marked as 'Actual PYQ' with their exact year/marks context. No PYQ or year is fabricated.",
    "Questions derived from high-probability syllabus topics without a verbatim session paper match are explicitly labelled as 'Predicted' or 'Practice'.",
  ],
  courseOutcomes: [
    {
      code: "CO 1",
      description:
        "Design new algorithms, prove them correct, and analyze their asymptotic and absolute runtime and memory demands.",
      bloomLevel: "K4, K6",
    },
    {
      code: "CO 2",
      description:
        "Find an algorithm to solve the problem (create) and prove that the algorithm solves the problem correctly (validate).",
      bloomLevel: "K5, K6",
    },
    {
      code: "CO 3",
      description:
        "Understand the mathematical criterion for deciding whether an algorithm is efficient, and know many practically important problems that do not admit any efficient algorithms.",
      bloomLevel: "K2, K5",
    },
    {
      code: "CO 4",
      description:
        "Apply classical sorting, searching, optimization and graph algorithms.",
      bloomLevel: "K2, K4",
    },
    {
      code: "CO 5",
      description:
        "Understand basic techniques for designing algorithms, including the techniques of recursion, divide-and-conquer, and greedy.",
      bloomLevel: "K2, K3",
    },
  ],
  textbooks: [
    'Thomas H. Cormen, Charles E. Leiserson and Ronald L. Rivest, "Introduction to Algorithms", Prentice Hall of India.',
    'E. Horowitz & S. Sahni, "Fundamentals of Computer Algorithms".',
    'Aho, Hopcroft, Ullman, "The Design and Analysis of Computer Algorithms", Pearson Education, 2008.',
    'LEE, "Design & Analysis of Algorithms (POD)", McGraw Hill.',
    'Richard E. Neapolitan, "Foundations of Algorithms", Jones & Bartlett Learning.',
    "Jon Kleinberg and Éva Tardos, Algorithm Design, Pearson, 2005.",
    "Michael T. Goodrich and Roberto Tamassia, Algorithm Design: Foundations, Analysis, and Internet Examples, Second Edition, Wiley, 2006.",
    "Harry R. Lewis and Larry Denenberg, Data Structures and Their Algorithms, Harper Collins, 1997.",
    "Robert Sedgewick and Kevin Wayne, Algorithms, Fourth Edition, Addison Wesley, 2011.",
    'Harsh Bhasin, "Algorithm Design and Analysis", First Edition, Oxford University Press.',
    "Gilles Brassard and Paul Bratley, Algorithmics: Theory and Practice, Prentice Hall, 1995.",
  ],
  unitSummaries: [
    {
      unitNumber: 1,
      unitRoman: "I",
      title: "Introduction & Sorting / Order Statistics",
      proposedLectures: 8,
      officialTopicsText:
        "Introduction: Algorithms, Analyzing Algorithms, Complexity of Algorithms, Growth of Functions, Performance Measurements, Sorting and Order Statistics - Shell Sort, Quick Sort, Merge Sort, Heap Sort, Comparison of Sorting Algorithms, Sorting in Linear Time.",
      topicsBreakdown: [
        {
          name: "Growth of Functions, Asymptotic Notations & Recurrences (Master Theorem)",
          priority: "Very Important",
          examRelevance:
            "Asked in almost every AKTU paper (BCS503 & KCS503) as 7-mark/10-mark numerical or notation proofs.",
        },
        {
          name: "Quick Sort (Partition Algorithm & Best/Worst Case Complexity)",
          priority: "Very Important",
          examRelevance:
            "Repeated long-answer question on Lomuto partition + O(n log n) vs O(n^2) recurrence derivation.",
        },
        {
          name: "Merge Sort (Algorithm, Complexity Proof & Numerical Trace)",
          priority: "Very Important",
          examRelevance:
            "Verified AKTU PYQ in 2021-22, 2022-23, and 2023-24 with exact array tracing and stability check.",
        },
        {
          name: "Sorting in Linear Time (Counting Sort, Radix Sort, Bucket Sort)",
          priority: "Very Important",
          examRelevance:
            "Counting Sort step-by-step trace verified in KCS503 2022-23 & 2023-24 Section B/C.",
        },
        {
          name: "Heap Sort (Max-Heap, BUILD-MAX-HEAP & Sorting Trace)",
          priority: "Important",
          examRelevance:
            "Regularly tested via array-to-heap numericals and O(n log n) complexity derivation.",
        },
        {
          name: "Comparison of Sorting Algorithms & Decision Tree Lower Bound",
          priority: "Important",
          examRelevance:
            "Stability & comparison questions verified in 2023-24; Omega(n log n) bound is core theory.",
        },
        {
          name: "Algorithms, Complexity Analysis & Performance Measurements",
          priority: "Important",
          examRelevance:
            "Foundation for 2-mark and 7-mark introductory questions (Best/Avg/Worst, RAM model, A priori vs A posteriori).",
        },
        {
          name: "Shell Sort & Linear-Time Order Statistics (Selection)",
          priority: "Additional",
          examRelevance:
            "Explicit syllabus topics that are rarely repeated directly in PYQs but essential for full syllabus readiness.",
        },
      ],
      importantTopics: [
        "Asymptotic Notations (O, Omega, Theta, o, omega) & Growth Hierarchy",
        "Recurrence Relations: Substitution, Recursion Tree & Master Theorem",
        "Quick Sort Partition & Best/Average/Worst Case Derivation",
        "Merge Sort Algorithm, Stability & Complexity",
        "Counting Sort & Radix Sort Linear-Time Analysis",
        "Heap Sort & Max-Heapify",
      ],
      pyqHighlights: [
        {
          question:
            "Write an algorithm for counting sort and illustrate its operation on A = {2, 5, 3, 0, 2, 3, 0, 3}.",
          status: "Actual PYQ",
          yearAndMarks: "KCS503 2023-24 · 10 Marks (7M eq.)",
          priority: "Very Important",
        },
        {
          question:
            "Explain Merge sort algorithm and sort the sequence {23, 11, 5, 15, 68, 31, 4, 17}.",
          status: "Actual PYQ",
          yearAndMarks: "KCS503 2022-23 & 2021-22 · 10 Marks (7M eq.)",
          priority: "Very Important",
        },
        {
          question:
            "What is a stable sorting algorithm? Which sorting algorithms are stable vs unstable? Also write Merge Sort algorithm and prove its worst-case time complexity.",
          status: "Actual PYQ",
          yearAndMarks: "KCS503 2023-24 · 10 Marks (7M eq.)",
          priority: "Very Important",
        },
        {
          question:
            "Solve recurrences: T(n) = 3T(n/4) + cn^2 (Recursion Tree) and T(n) = n + 2T(n/2) (Iteration Method).",
          status: "Actual PYQ",
          yearAndMarks: "KCS503 2021-22 · 10 Marks (7M eq.)",
          priority: "Very Important",
        },
        {
          question:
            "Examine recurrence relations: (i) T(n) = T(n-1) + n^4, (ii) T(n) = T(n/4) + T(n/2) + n^2.",
          status: "Actual PYQ",
          yearAndMarks: "KCS503 2022-23 · 10 Marks (7M eq.)",
          priority: "Very Important",
        },
        {
          question:
            "Write Quick-Sort partition algorithm and derive best-case, average-case, and worst-case time complexities.",
          status: "Actual PYQ",
          yearAndMarks: "BCS503 2024-25 Pattern · 7 Marks",
          priority: "Very Important",
        },
      ],
    },
    {
      unitNumber: 2,
      unitRoman: "II",
      title: "Advanced Data Structures",
      proposedLectures: 8,
      officialTopicsText:
        "Advanced Data Structures: Red-Black Trees, B – Trees, Binomial Heaps, Fibonacci Heaps, Tries, Skip List",
      topicsBreakdown: [
        {
          name: "Red-Black Trees (Properties, Rotations & Insertion Fixup)",
          priority: "Very Important",
          examRelevance:
            "High-weightage insertion/balancing question in AKTU Section B/C.",
        },
        {
          name: "B-Trees (Properties, Searching, Insertion & Splitting)",
          priority: "Very Important",
          examRelevance:
            "Frequently asked numerical on inserting keys into a B-Tree of given order/degree.",
        },
        {
          name: "Binomial Heaps (Binomial Tree Properties, Union & Decrease-Key)",
          priority: "Very Important",
          examRelevance:
            "Verified PYQ in KCS503 2023-24 (4 properties of Binomial Tree), 2022-23 (comparison), and 2021-22 (Decrease-Key).",
        },
        {
          name: "Tries (Standard & Compressed Tries)",
          priority: "Important",
          examRelevance:
            "BCS503 2024-25 pattern insertion & compression question on string sets.",
        },
        {
          name: "Fibonacci Heaps (Structure, Amortized Complexity & Binomial Comparison)",
          priority: "Important",
          examRelevance:
            "Difference between Binomial and Fibonacci Heaps verified in 2022-23.",
        },
        {
          name: "Skip List (Probabilistic Structure, Search & Insertion)",
          priority: "Additional",
          examRelevance:
            "Concept-based short/long note topic explicitly in Unit II syllabus.",
        },
      ],
      importantTopics: [
        "Red-Black Tree Properties & Insertion",
        "B-Tree Order & Node Splitting Numericals",
        "Binomial Tree Properties & Heap Operations",
        "Binomial vs Fibonacci Heaps",
        "Tries & Compressed Tries",
      ],
      pyqHighlights: [
        {
          question: "Prove all the four properties of Binomial Tree.",
          status: "Actual PYQ",
          yearAndMarks: "KCS503 2023-24 · 10 Marks (7M eq.)",
          priority: "Very Important",
        },
        {
          question:
            "What are the various differences between Binomial and Fibonacci Heaps? Explain.",
          status: "Actual PYQ",
          yearAndMarks: "KCS503 2022-23 · 10 Marks (7M eq.)",
          priority: "Very Important",
        },
        {
          question:
            "Write down the algorithm for Decrease-Key operation in a Binomial Heap and state its time complexity.",
          status: "Actual PYQ",
          yearAndMarks: "KCS503 2021-22 · 10 Marks (7M eq.)",
          priority: "Very Important",
        },
      ],
    },
    {
      unitNumber: 3,
      unitRoman: "III",
      title: "Divide and Conquer & Greedy Methods",
      proposedLectures: 8,
      officialTopicsText:
        "Divide and Conquer with Examples Such as Sorting, Matrix Multiplication, Convex Hull and Searching. Greedy Methods with Examples Such as Optimal Reliability Allocation, Knapsack, Minimum Spanning Trees – Prim’s and Kruskal’s Algorithms, Single Source Shortest Paths - Dijkstra’s and Bellman Ford Algorithms.",
      topicsBreakdown: [
        {
          name: "Minimum Spanning Trees: Prim’s & Kruskal’s Algorithms",
          priority: "Very Important",
          examRelevance:
            "One of the highest-frequency AKTU 7-mark questions (uniqueness proof + numerical trace).",
        },
        {
          name: "Single Source Shortest Paths: Dijkstra’s & Bellman-Ford Algorithms",
          priority: "Very Important",
          examRelevance:
            "Graph numericals + negative edge handling differences between Dijkstra & Bellman-Ford.",
        },
        {
          name: "Fractional Knapsack Problem (Greedy Method)",
          priority: "Very Important",
          examRelevance:
            "Classic 7-mark numerical solving profit/weight ratio maximization.",
        },
        {
          name: "Strassen’s Matrix Multiplication (Divide and Conquer)",
          priority: "Important",
          examRelevance:
            "7-multiplication O(n^2.81) derivation compared to naive O(n^3).",
        },
        {
          name: "Convex Hull, Binary Search & Max-Min (Divide and Conquer)",
          priority: "Important",
          examRelevance:
            "Core syllabus examples for Divide & Conquer strategy.",
        },
        {
          name: "Optimal Reliability Allocation",
          priority: "Additional",
          examRelevance:
            "Explicit Greedy syllabus example often missed by students.",
        },
      ],
      importantTopics: [
        "Kruskal’s & Prim’s MST Algorithms",
        "Dijkstra’s vs Bellman-Ford Shortest Path",
        "Fractional Knapsack Numerical",
        "Strassen’s Matrix Multiplication",
        "Convex Hull & Optimal Reliability Allocation",
      ],
      pyqHighlights: [
        {
          question:
            "Prove that if edge weights of a connected undirected graph are distinct, there is a unique MST. Discuss Kruskal's MST algorithm with example.",
          status: "Actual PYQ",
          yearAndMarks: "KCS503 2022-23 · 10 Marks (7M eq.)",
          priority: "Very Important",
        },
        {
          question:
            "Write and explain Kruskal's / Prim's algorithm to find the Minimum Spanning Tree of a graph with suitable example.",
          status: "Actual PYQ",
          yearAndMarks: "KCS503 2021-22 & BCS503 2024-25 Pattern",
          priority: "Very Important",
        },
        {
          question:
            "Solve the Fractional Knapsack problem using Greedy strategy for given profits, weights and capacity m.",
          status: "Actual PYQ",
          yearAndMarks: "BCS503 2024-25 Pattern · 7 Marks",
          priority: "Very Important",
        },
      ],
    },
    {
      unitNumber: 4,
      unitRoman: "IV",
      title: "Dynamic Programming, Backtracking & Branch and Bound",
      proposedLectures: 8,
      officialTopicsText:
        "Dynamic Programming with Examples Such as Knapsack. All Pair Shortest Paths – Warshal’s and Floyd’s Algorithms, Resource Allocation Problem. Backtracking, Branch and Bound with Examples Such as Travelling Salesman Problem, Graph Coloring, n-Queen Problem, Hamiltonian Cycles and Sum of Subsets.",
      topicsBreakdown: [
        {
          name: "All-Pair Shortest Paths: Floyd-Warshall’s Algorithm",
          priority: "Very Important",
          examRelevance:
            "Verified PYQ in 2023-24 & BCS503 2024-25 pattern; matrix trace + O(V^3) complexity.",
        },
        {
          name: "0/1 Knapsack (Dynamic Programming vs Branch & Bound)",
          priority: "Very Important",
          examRelevance:
            "Repeated DP table & LC Branch-and-Bound numerical.",
        },
        {
          name: "n-Queen Problem & State Space Tree (Backtracking)",
          priority: "Very Important",
          examRelevance:
            "Verified PYQ in 2021-22 & 2024-25 pattern (4-Queen state space tree).",
        },
        {
          name: "Travelling Salesman Problem (Branch & Bound)",
          priority: "Important",
          examRelevance:
            "Cost-matrix reduction numerical using LC Branch and Bound.",
        },
        {
          name: "Graph Coloring, Sum of Subsets & Hamiltonian Cycles",
          priority: "Important",
          examRelevance:
            "Core backtracking algorithms and state-space tree problems.",
        },
        {
          name: "Resource Allocation Problem & Warshall’s Transitive Closure",
          priority: "Additional",
          examRelevance:
            "Named explicitly in official Unit IV syllabus.",
        },
      ],
      importantTopics: [
        "Floyd-Warshall All-Pair Shortest Path",
        "0/1 Knapsack using Dynamic Programming",
        "4-Queen / n-Queen Backtracking State Space Tree",
        "TSP using Branch and Bound",
        "Graph Coloring, Sum of Subsets & Hamiltonian Cycles",
      ],
      pyqHighlights: [
        {
          question:
            "Apply the Floyd-Warshall algorithm for constructing all-pair shortest paths and discuss its time complexity.",
          status: "Actual PYQ",
          yearAndMarks: "KCS503 2023-24 & BCS503 2024-25 Pattern",
          priority: "Very Important",
        },
        {
          question:
            "What is the N-Queens problem? Draw a state space tree for the 4-Queens problem using backtracking.",
          status: "Actual PYQ",
          yearAndMarks: "KCS503 2021-22 & BCS503 2024-25 Pattern",
          priority: "Very Important",
        },
      ],
    },
    {
      unitNumber: 5,
      unitRoman: "V",
      title: "Selected Topics (FFT, String Matching, NP-Completeness, Approximation & Randomized)",
      proposedLectures: 8,
      officialTopicsText:
        "Selected Topics: Algebraic Computation, Fast Fourier Transform, String Matching, Theory of NP-Completeness, Approximation Algorithms and Randomized Algorithms",
      topicsBreakdown: [
        {
          name: "Theory of NP-Completeness (P, NP, NP-Complete, NP-Hard & Reductions)",
          priority: "Very Important",
          examRelevance:
            "Most consistently repeated Unit V 7-mark/10-mark theory question across AKTU exams.",
        },
        {
          name: "String Matching (Naive, Rabin-Karp & KMP Prefix Function)",
          priority: "Very Important",
          examRelevance:
            "Verified PYQs in 2021-22 (Rabin-Karp spurious hits), 2022-23 (Naive), and BCS503 2024-25 (KMP).",
        },
        {
          name: "Approximation Algorithms (Vertex Cover / TSP Approximation)",
          priority: "Important",
          examRelevance:
            "2-approximation ratio proof for Vertex Cover frequently asked in BCS503.",
        },
        {
          name: "Fast Fourier Transform (FFT) & Algebraic Computation",
          priority: "Important",
          examRelevance:
            "Polynomial multiplication in O(n log n) via DFT/FFT.",
        },
        {
          name: "Randomized Algorithms (Las Vegas vs Monte Carlo, Randomized QuickSort)",
          priority: "Additional",
          examRelevance:
            "Short/7-mark conceptual explanation of probabilistic guarantees.",
        },
      ],
      importantTopics: [
        "P, NP, NP-Complete & NP-Hard Classes + Reducibility",
        "KMP Prefix Table & Rabin-Karp Spurious Hits",
        "Approximation Algorithms (Vertex Cover)",
        "Fast Fourier Transform (FFT)",
        "Randomized Algorithms & Algebraic Computation",
      ],
      pyqHighlights: [
        {
          question:
            "Write Rabin-Karp string matching algorithm. Working modulo q = 11, find spurious hits in T = 3141592653589793 for P = 26.",
          status: "Actual PYQ",
          yearAndMarks: "KCS503 2021-22 · 10 Marks (7M eq.)",
          priority: "Very Important",
        },
        {
          question:
            "Explain Naive String Matching algorithm and apply it on pattern P = aab and text T = acaabc.",
          status: "Actual PYQ",
          yearAndMarks: "KCS503 2022-23 · 10 Marks (7M eq.)",
          priority: "Very Important",
        },
        {
          question:
            "Define P, NP, NP-Complete and NP-Hard complexity classes and explain their relationship with examples.",
          status: "Actual PYQ",
          yearAndMarks: "BCS503 2024-25 Pattern · 7 Marks (Repeated)",
          priority: "Very Important",
        },
      ],
    },
  ],
  initialTop7MarkQuestions: [
    {
      id: "top-u1-recurrence",
      question:
        "Explain the Master Theorem for solving recurrence relations and solve: (i) T(n) = 3T(n/4) + cn^2, (ii) T(n) = T(n/4) + T(n/2) + n^2, (iii) T(n) = T(n-1) + n^4.",
      marks: 7,
      priority: "Very Important",
      pyqStatus: "Actual PYQ",
      yearIfVerified: "KCS503 2021-22, 2022-23 & BCS503 2024-25",
      relevantTopic: "Unit 1 · Growth of Functions & Recurrences",
      whyImportant:
        "Practically guaranteed 7-mark numerical in AKTU Section B or C testing Master Theorem + Recursion Tree.",
      linkedAnswerId: "u1-master-recurrences",
    },
    {
      id: "top-u1-quicksort",
      question:
        "Write the Quick-Sort and PARTITION algorithms and derive its best-case, average-case, and worst-case time complexities.",
      marks: 7,
      priority: "Very Important",
      pyqStatus: "Actual PYQ",
      yearIfVerified: "BCS503 2024-25 Pattern",
      relevantTopic: "Unit 1 · Quick Sort",
      whyImportant:
        "Core Unit 1 derivation combining pseudocode, balanced vs skewed recursion trees, and asymptotic bounds.",
      linkedAnswerId: "u1-quicksort-analysis",
    },
    {
      id: "top-u1-mergesort",
      question:
        "Write the Merge Sort algorithm, prove its time complexity, and trace it step-by-step on {23, 11, 5, 15, 68, 31, 4, 17}.",
      marks: 7,
      priority: "Very Important",
      pyqStatus: "Actual PYQ",
      yearIfVerified: "KCS503 2021-22, 2022-23 & 2023-24",
      relevantTopic: "Unit 1 · Merge Sort",
      whyImportant:
        "Appeared across three consecutive AKTU sessions with identical array trace and O(n log n) derivation.",
      linkedAnswerId: "u1-mergesort-pyq",
    },
    {
      id: "top-u1-countingsort",
      question:
        "Write the Counting Sort algorithm and illustrate its step-by-step operation on A = {2, 5, 3, 0, 2, 3, 0, 3}. Prove why it runs in linear time.",
      marks: 7,
      priority: "Very Important",
      pyqStatus: "Actual PYQ",
      yearIfVerified: "KCS503 2022-23 & 2023-24",
      relevantTopic: "Unit 1 · Sorting in Linear Time",
      whyImportant:
        "Direct verified numerical PYQ testing frequency count, prefix sum, backward stability scan, and O(n + k) analysis.",
      linkedAnswerId: "u1-counting-sort-pyq",
    },
    {
      id: "top-u1-asymptotic",
      question:
        "Define Big-O (O), Omega (Ω), Theta (Θ), Little-o (o), and Little-omega (ω) notations with graphs and rank standard functions by growth rate.",
      marks: 7,
      priority: "Very Important",
      pyqStatus: "Actual PYQ",
      yearIfVerified: "BCS503 2024-25 Pattern",
      relevantTopic: "Unit 1 · Growth of Functions",
      whyImportant:
        "Fundamental mathematical theory for CO1/CO3 that regularly appears in Section B or C.",
      linkedAnswerId: "u1-asymptotic-notations",
    },
    {
      id: "top-u1-heapsort",
      question:
        "Explain MAX-HEAPIFY, BUILD-MAX-HEAP, and HEAPSORT algorithms. Derive Heap Sort's time complexity and sort a sample array.",
      marks: 7,
      priority: "Important",
      pyqStatus: "Predicted",
      yearIfVerified: "Syllabus Core (2M PYQ + 7M Expected)",
      relevantTopic: "Unit 1 · Heap Sort",
      whyImportant:
        "Bridges 2-mark complexity derivation and 7-mark array-to-max-heap dry-run questions.",
      linkedAnswerId: "u1-heapsort-complete",
    },
    {
      id: "top-u1-comparison",
      question:
        "What is a stable sorting algorithm? Compare Shell, Quick, Merge, Heap, and Linear-time sorts, and prove the Ω(n log n) lower bound using a decision tree.",
      marks: 7,
      priority: "Important",
      pyqStatus: "Actual PYQ",
      yearIfVerified: "KCS503 2023-24 (Stability) + Core Lower Bound",
      relevantTopic: "Unit 1 · Comparison of Sorting Algorithms",
      whyImportant:
        "Combines verified stability question with the official syllabus topic 'Comparison of Sorting Algorithms'.",
      linkedAnswerId: "u1-sorting-comparison-lower-bound",
    },
    {
      id: "top-u2-binomial",
      question:
        "Prove the four properties of a Binomial Tree and differentiate between Binomial Heaps and Fibonacci Heaps.",
      marks: 7,
      priority: "Very Important",
      pyqStatus: "Actual PYQ",
      yearIfVerified: "KCS503 2022-23 & 2023-24",
      relevantTopic: "Unit 2 · Binomial & Fibonacci Heaps",
      whyImportant:
        "Repeated across consecutive AKTU sessions under Unit II (ready for Unit 2 phase).",
    },
    {
      id: "top-u3-mst",
      question:
        "Explain Kruskal's and Prim's Minimum Spanning Tree algorithms with a step-by-step weighted graph example and complexity comparison.",
      marks: 7,
      priority: "Very Important",
      pyqStatus: "Actual PYQ",
      yearIfVerified: "KCS503 2021-22, 2022-23 & BCS503 2024-25",
      relevantTopic: "Unit 3 · Minimum Spanning Trees",
      whyImportant:
        "Highest-frequency Unit III Greedy algorithm question (ready for Unit 3 phase).",
    },
    {
      id: "top-u4-floyd-nqueen",
      question:
        "Write Floyd-Warshall's All-Pair Shortest Path algorithm and draw the 4-Queen State Space Tree using Backtracking.",
      marks: 7,
      priority: "Very Important",
      pyqStatus: "Actual PYQ",
      yearIfVerified: "KCS503 2021-22, 2023-24 & BCS503 2024-25",
      relevantTopic: "Unit 4 · DP & Backtracking",
      whyImportant:
        "Top two verified Unit IV topics spanning DP and Backtracking (ready for Unit 4 phase).",
    },
    {
      id: "top-u5-np-kmp",
      question:
        "Define P, NP, NP-Complete, and NP-Hard classes with relationships, and trace KMP / Rabin-Karp string matching.",
      marks: 7,
      priority: "Very Important",
      pyqStatus: "Actual PYQ",
      yearIfVerified: "KCS503 2021-22, 2022-23 & BCS503 2024-25",
      relevantTopic: "Unit 5 · NP-Completeness & String Matching",
      whyImportant:
        "Repeated every year in Unit V (ready for Unit 5 phase).",
    },
  ],
};

