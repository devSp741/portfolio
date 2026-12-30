import { UnitOverviewData } from "../../../../types/study";

export const unit1Overview: UnitOverviewData = {
  unitNumber: 1,
  unitRoman: "I",
  title: "Introduction, Algorithm Analysis & Sorting / Order Statistics",
  officialSyllabusText:
    "Introduction: Algorithms, Analyzing Algorithms, Complexity of Algorithms, Growth of Functions, Performance Measurements, Sorting and Order Statistics - Shell Sort, Quick Sort, Merge Sort, Heap Sort, Comparison of Sorting Algorithms, Sorting in Linear Time.",
  proposedLectures: 8,
  introductionEnglish:
    "Unit I builds the mathematical and algorithmic foundation for the entire Design and Analysis of Algorithm (BCS503) course. It begins with defining what makes an algorithm correct and efficient under the Random Access Machine (RAM) model, establishes asymptotic bounds and recurrence-solving tools (Substitution, Recursion Tree, Master Theorem), and applies these tools rigorously to classical comparison-based sorting algorithms (Shell, Quick, Merge, Heap) as well as linear-time non-comparison sorting (Counting, Radix, Bucket) and Order Statistics.",
  introductionHinglish:
    "Unit I poore DAA (BCS503) subject ki mathematical foundation hai. Is unit me hum pehle yeh seekhte hain ki kisi bhi algorithm ki speed (time complexity) aur memory usage (space complexity) ko hardware se independent rehkar kaise measure kiya jata hai. Uske baad Asymptotic Notations (Big-O, Omega, Theta) aur Recurrence Relations (Master Theorem & Recursion Tree) aate hain — jinse AKTU exam me lagbhag har saal 7-mark ka numerical pucha jata hai. Second half me Sorting aur Order Statistics cover hote hain: Quick Sort, Merge Sort, Heap Sort, Shell Sort, Comparison Lower Bound (Omega(n log n)), aur Linear-Time Sorts (Counting, Radix, Bucket Sort).",
  completeTopics: [
    "Algorithms & Characteristics + Loop Invariant Correctness",
    "Analyzing Algorithms (Best, Average, Worst-Case & RAM Model)",
    "Complexity of Algorithms (Time & Space Complexity, Step Count)",
    "Growth of Functions & Asymptotic Notations (O, Ω, Θ, o, ω)",
    "Recurrence Relations (Substitution, Iteration, Recursion Tree, Master Theorem)",
    "Performance Measurements (A Priori vs A Posteriori, Time-Space Tradeoff)",
    "Order Statistics (Minimum, Maximum, Median & i-th Smallest Selection)",
    "Shell Sort (Diminishing Increment Sort)",
    "Quick Sort (Lomuto/Hoare Partition & Complexity Derivations)",
    "Merge Sort (Divide & Conquer + Recursion Tree + Stability)",
    "Heap Sort (Max-Heapify, Build-Max-Heap & Sorting Trace)",
    "Comparison of Sorting Algorithms & Decision Tree Ω(n log n) Lower Bound",
    "Sorting in Linear Time (Counting Sort, Radix Sort, Bucket Sort)",
  ],
  importantTopics: [
    "Asymptotic Notations (O, Ω, Θ, o, ω) with graphical proofs & function ranking",
    "Recurrence Relations using Master Theorem, Iteration & Recursion Tree",
    "Quick Sort Partition Algorithm & Best/Worst Complexity Derivation",
    "Merge Sort Algorithm, O(n log n) Derivation & Array Dry Run",
    "Counting Sort Algorithm & Step-by-Step Numerical Trace",
    "Heap Sort (BUILD-MAX-HEAP & HEAPSORT) + Complexity",
    "Stability & Comparison Table of All Sorting Algorithms",
  ],
  highPriorityTopics: [
    "Master Theorem + Recursion Tree Numericals (Near-certain 7M question)",
    "Counting Sort Numerical Trace — e.g. A = {2, 5, 3, 0, 2, 3, 0, 3} (Repeated AKTU PYQ)",
    "Merge Sort Trace & Complexity Proof — e.g. {23, 11, 5, 15, 68, 31, 4, 17} (Repeated AKTU PYQ)",
    "Quick Sort Partition + Best O(n log n) vs Worst O(n^2) Proof (Repeated AKTU PYQ)",
  ],
  examPatternNotes: [
    "Section A (2 Marks): Expect crisp definitions or 2-line derivations such as 'Derive time complexity of Heap Sort', 'Define Big-O vs Theta', or 'Why is Counting Sort stable?'.",
    "Section B & Section C (7 Marks in BCS503): Typically 1 pure mathematical question (Asymptotic bounds or Recurrence/Master Theorem) AND 1 sorting algorithm + dry-run/complexity question (Merge Sort, Quick Sort, or Counting Sort) appear from Unit I.",
    "Always include: (1) formal definition/recurrence, (2) clean pseudocode, (3) labelled tree or array diagram, and (4) complete step-by-step dry run when an array is given — skipping the dry run or diagram costs 2–3 marks in AKTU checking.",
  ],
};

