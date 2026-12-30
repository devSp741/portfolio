import { TopicStudyModule } from "../../../../types/study";

export const topic3ShellAndQuickSort: TopicStudyModule = {
  id: "u1-shell-quick-sort",
  order: 3,
  title: "Sorting & Order Statistics: Shell Sort & Quick Sort",
  syllabusTag: "Sorting and Order Statistics - Shell Sort, Quick Sort",
  estimatedMinutes: 45,
  priority: "Very Important",
  topicIntroduction: {
    english:
      "Sorting arranges records in non-decreasing order so searching and order statistics (such as finding the minimum, maximum, or median) become efficient. Shell Sort improves Insertion Sort via diminishing gap increments, whereas Quick Sort uses Divide and Conquer partitioning to achieve fast in-place O(n log n) average performance.",
    hinglish:
      "Sorting ka matlab hai data ko ascending ya descending order me lagana taaki searching aur Order Statistics (jaise smallest, largest ya median element) nikalna asaan ho jaye. Is topic me hum do important sorting algorithms padhenge: Shell Sort (jo Insertion Sort ka upgraded version hai) aur Quick Sort (jo AKTU exams me 7 marks ke liye bahut baar pucha jata hai).",
  },
  keyDefinitions: [
    {
      term: "Order Statistic (i-th Order Statistic)",
      english:
        "The i-th order statistic of a set of n elements is the i-th smallest element (for i = 1 it is the minimum, for i = n the maximum, and for i = ⌊(n+1)/2⌋ the median).",
      hinglish:
        "n elements ke set me jo i-th sabse chhota element hota hai use i-th order statistic kehte hain — jaise 1st minimum hai, n-th maximum hai, aur beech wala median hota hai.",
    },
    {
      term: "Pivot & Partitioning (Quick Sort)",
      english:
        "Partitioning picks a pivot element and rearranges array elements in-place so all elements ≤ pivot lie to its left and all elements > pivot lie to its right, placing the pivot at its final sorted index.",
      hinglish:
        "Partition me ek pivot element select karte hain aur poore array ko aise arrange karte hain ki pivot se chhote elements left me aur bade elements right me aa jayein — isse pivot apni exact sorted position par fix ho jata hai.",
    },
    {
      term: "Shell Sort (Diminishing Increment Sort)",
      english:
        "An in-place comparison sort that generalizes Insertion Sort by sorting pairs of elements separated by a decreasing gap h (h-sorting), ending with gap h = 1.",
      hinglish:
        "Shell Sort me hum seedhe padosi elements ko compare karne ke bajaye ek gap 'h' par rakhe elements ko Insertion Sort karte hain aur har pass me gap kam karte jate hain jab tak gap = 1 na ho jaye.",
    },
  ],
  diagrams: [
    {
      id: "quicksort-trees",
      title: "Quick Sort Recursion Trees: Best Case Θ(n log n) vs Worst Case Θ(n²)",
      caption:
        "Balanced pivot splits keep recursion depth log₂n; consistently extreme pivots create skewed depth n.",
    },
  ],
  examAnswers: [
    {
      id: "u1-quicksort-analysis",
      question:
        "Write the Quick-Sort and PARTITION algorithms and derive its best-case, average-case, and worst-case time complexities with suitable recursion trees and a dry run.",
      marks: 7,
      priority: "Very Important",
      origin: "Actual PYQ",
      examReference: "BCS503 2024-25 Pattern · 7 Marks",
      relevantTopic: "Quick Sort",
      whyImportant:
        "One of the highest-probability 7-mark questions in Unit 1 testing pseudocode, recurrence derivation, and pivot behavior.",
      introduction:
        "Quick Sort, invented by C. A. R. Hoare, is one of the fastest general-purpose sorting algorithms in practice. Despite having a quadratic worst-case complexity, its low constant factors, in-place operation, and strong cache locality make it the default array sorter in standard libraries.",
      definition:
        "Quick Sort is a Divide-and-Conquer, in-place, unstable comparison sorting algorithm that partitions an array around a chosen pivot element and recursively sorts the resulting left and right subarrays.",
      mainExplanation: [
        {
          heading: "1. Divide-and-Conquer Mechanism & Pseudocode (Lomuto Partition)",
          paragraphs: [
            "Divide: Partition A[low..high] around pivot x = A[high] to find its final index pi such that A[low..pi-1] ≤ x ≤ A[pi+1..high]. Conquer: Recursively sort A[low..pi-1] and A[pi+1..high]. Combine: No work is needed because sorting happens in-place.",
          ],
          codeBlock: {
            title: "QUICKSORT and Lomuto PARTITION Algorithms",
            language: "text",
            code: `QUICKSORT(A, low, high)
1. if low < high
2.     pi = PARTITION(A, low, high)
3.     QUICKSORT(A, low, pi - 1)
4.     QUICKSORT(A, pi + 1, high)

PARTITION(A, low, high)
1. pivot = A[high]
2. i = low - 1
3. for j = low to high - 1
4.     if A[j] <= pivot
5.         i = i + 1
6.         swap A[i] with A[j]
7. swap A[i + 1] with A[high]
8. return i + 1`,
          },
        },
        {
          heading: "2. Best-Case Time Complexity — Θ(n log n)",
          paragraphs: [
            "Occurs when PARTITION always selects the median, dividing the array into two equal halves of size n/2.",
            "Recurrence: T(n) = 2T(n/2) + Θ(n). Here a = 2, b = 2, n^(log₂ 2) = n = f(n). By Master Theorem Case 2, T(n) = Θ(n log n).",
          ],
        },
        {
          heading: "3. Worst-Case Time Complexity — Θ(n²)",
          paragraphs: [
            "Occurs when the array is already sorted (ascending or descending) and the pivot is always the smallest or largest element, giving unbalanced subarrays of size (n - 1) and 0.",
            "Recurrence: T(n) = T(n - 1) + T(0) + Θ(n) = T(n - 1) + c·n. Expanding iteratively: T(n) = T(1) + c(n + (n-1) + ... + 2) = Θ(n²).",
          ],
        },
        {
          heading: "4. Average-Case Time Complexity — Θ(n log n)",
          paragraphs: [
            "Even if every partition produces a highly lopsided constant-ratio split such as 9:1 (9n/10 and n/10), the recursion tree depth remains log_(10/9)(n) = O(log n) and every full level does at most c·n work, yielding T(n) = O(n log n). Formally, under random permutations or Randomized Quick Sort (picking a random pivot), expected runtime is Θ(n log n).",
          ],
        },
      ],
      importantPoints: [
        {
          title: "Space Complexity (Call Stack)",
          detail:
            "Auxiliary array space is O(1) (in-place), but recursion stack uses O(log n) in best/average case and O(n) in worst case.",
        },
        {
          title: "Unstable Nature",
          detail:
            "Long-distance swaps during PARTITION can alter the relative order of equal keys, making standard Quick Sort unstable.",
        },
        {
          title: "Fixing Worst Case via Randomization",
          detail:
            "Swapping A[high] with a randomly chosen index A[random(low, high)] before PARTITION prevents adversarial O(n²) inputs.",
        },
      ],
      diagram: {
        id: "quicksort-trees",
        title: "Quick Sort Best Case vs Worst Case Recursion Tree",
        caption: "Draw both balanced (log₂ n height) and skewed (n height) trees in the exam.",
      },
      example: {
        title: "Lomuto Partition Dry Run on A = [10, 80, 30, 90, 40, 50, 70]",
        steps: [
          "Initial call: low = 0, high = 6, pivot = A[6] = 70, i = -1.",
          "j = 0: A[0] = 10 ≤ 70 → i = 0, swap A[0], A[0] → [10, 80, 30, 90, 40, 50, 70].",
          "j = 1: A[1] = 80 > 70 → no swap.",
          "j = 2: A[2] = 30 ≤ 70 → i = 1, swap A[1], A[2] → [10, 30, 80, 90, 40, 50, 70].",
          "j = 3: A[3] = 90 > 70 → no swap.",
          "j = 4: A[4] = 40 ≤ 70 → i = 2, swap A[2], A[4] → [10, 30, 40, 90, 80, 50, 70].",
          "j = 5: A[5] = 50 ≤ 70 → i = 3, swap A[3], A[5] → [10, 30, 40, 50, 80, 90, 70].",
          "Loop ends: swap A[i+1] = A[4] (80) with pivot A[6] (70) → [10, 30, 40, 50, 70, 90, 80]. Pivot 70 is placed at index 4.",
          "Recursively sorting left [10, 30, 40, 50] and right [90, 80] yields [10, 30, 40, 50, 70, 80, 90].",
        ],
        finalResult: "Sorted output = [10, 30, 40, 50, 70, 80, 90].",
      },
      prosAndCons: {
        advantages: [
          "In-place sorting (needs no extra O(n) merge array).",
          "Fastest general-purpose array sort in practice due to cache locality.",
        ],
        disadvantages: [
          "Worst-case time degrades to O(n²) on already-sorted inputs without randomization.",
          "Not stable; equal elements may change relative order.",
        ],
      },
      applications: [
        "Standard library sorting for primitive arrays (C qsort, C++ std::sort introsort).",
        "Foundation of Randomized Selection (QuickSelect) for O(n) order statistics.",
      ],
      conclusion:
        "Quick Sort achieves O(n log n) performance in best and average cases through balanced partitioning, and remains the practical benchmark for in-place sorting when combined with random pivot selection.",
      hinglishExplanation: {
        overview:
          "Quick Sort AKTU Unit 1 ka Very Important 7-mark question hai. Isme teen cheezein check hoti hain: Partition algorithm sahi likha hai ya nahi, Best case O(n log n) aur Worst case O(n²) ka recurrence proof, aur ek chhota dry run.",
        coreConcept: [
          {
            heading: "PARTITION Kaise Kaam Karta Hai? (3 Simple Rules)",
            explanation:
              "Socho line me bachche khade hain aur sabse last wale bachche ko Pivot (divider) bana diya:",
            bullets: [
              "Step 1: `i = low - 1` rakho (yeh batata hai pivot se chhote elements kahan tak jama hue hain).",
              "Step 2: `j` ko `low` se `high - 1` tak chalao. Jab bhi `A[j] <= pivot` mile, `i` ko 1 aage badhao aur `A[i] ↔ A[j]` swap kar do.",
              "Step 3: Loop ke baad pivot (`A[high]`) ko `A[i + 1]` par swap kar do — bas pivot apni pakki sorted jagah par baith gaya!",
            ],
          },
          {
            heading: "Best Case vs Worst Case (Asaan Logic)",
            explanation:
              "Quick Sort ki speed poori tarah pivot ke split par depend karti hai:",
            bullets: [
              "Best Case Θ(n log n): Jab pivot har baar array ko bilkul aadha-aadha (50%-50%) tode → T(n) = 2T(n/2) + n.",
              "Worst Case Θ(n²): Jab array pehle se sorted ho aur ek side 0 element, dusri side n-1 element bache → T(n) = T(n-1) + n.",
            ],
            examTip:
              "Best aur Worst case dono ke Recursion Trees side-by-side draw karna mat bhulna — bina diagram ke derivation adhuri lagti hai.",
          },
        ],
        workedExampleSummary:
          "[10, 80, 30, 90, 40, 50, 70] me pivot = 70 lekar i aur j pointers chalane par pehle step-by-step 10, 30, 40, 50 left me aa jate hain, phir 70 index 4 par fix ho jata hai aur [80, 90] right me sort ho jata hai.",
        examWritingStrategy: [
          "Lomuto PARTITION ka pseudocode line-by-line clean likho ('i = low - 1' aur final swap 'A[i+1] ↔ A[high]' zaroor check karo).",
          "Average case me 9:1 split ya Randomized Quick Sort ka mention karke Θ(n log n) samjhao.",
          "Space complexity O(log n) stack + O(1) auxiliary space clear likho.",
        ],
      },
    },
    {
      id: "u1-shell-sort",
      question:
        "Explain Shell Sort as a generalization of Insertion Sort. Write its algorithm, sort the array A = {35, 33, 42, 10, 14, 19, 27, 44} using Shell's gap sequence, and discuss its complexity.",
      marks: 7,
      priority: "Additional",
      origin: "Predicted",
      examReference: "Official Unit 1 Syllabus Topic",
      relevantTopic: "Shell Sort",
      whyImportant:
        "Explicitly listed in the Unit 1 official syllabus; preparing this ensures zero unstudied syllabus topics if a direct question or comparison appears.",
      introduction:
        "Standard Insertion Sort performs poorly when small elements reside near the end of an array because it can move elements only one adjacent step at a time, leading to O(n²) inversions. Donald Shell solved this bottleneck in 1959 by comparing elements across larger intervals first.",
      definition:
        "Shell Sort (also known as Diminishing Increment Sort) is an in-place comparison-based sorting algorithm that generalizes Insertion Sort by allowing exchanges of elements separated by a decreasing gap sequence h_k > h_{k-1} > ... > 1.",
      mainExplanation: [
        {
          heading: "1. Core Working Principle (h-Sorting)",
          paragraphs: [
            "Instead of sorting adjacent elements directly, Shell Sort divides the array logically into interleaved sublists of stride h (the gap) and applies Insertion Sort to each sublist. Repeating this for smaller and smaller gaps progressively reduces large inversions, so by the final pass (gap = 1), the array is nearly sorted and standard Insertion Sort finishes in near-linear time.",
          ],
          codeBlock: {
            title: "SHELL-SORT Algorithm (Shell's Gap Sequence n/2, n/4, ..., 1)",
            language: "text",
            code: `SHELL-SORT(A, n)
1. gap = floor(n / 2)
2. while gap >= 1
3.     for i = gap to n - 1
4.         temp = A[i]
5.         j = i
6.         while j >= gap and A[j - gap] > temp
7.             A[j] = A[j - gap]
8.             j = j - gap
9.         A[j] = temp
10.    gap = floor(gap / 2)`,
          },
        },
        {
          heading: "2. Common Gap Sequences & Complexity",
          paragraphs: [
            "Shell Sort's worst-case time complexity depends heavily on the chosen gap sequence:",
          ],
          bullets: [
            "Shell's Original Sequence (⌊n/2⌋, ⌊n/4⌋, ..., 1): Worst-case O(n²).",
            "Hibbard's Sequence (2^k - 1: 1, 3, 7, 15, ...): Worst-case Θ(n^(3/2)).",
            "Knuth's Sequence ((3^k - 1)/2: 1, 4, 13, 40, ...): Worst-case O(n^(3/2)).",
            "Pratt's Sequence (2^p · 3^q): Worst-case O(n log² n).",
            "Best Case: O(n log n) when already sorted; Space Complexity: O(1) in-place; Stability: Unstable (long-gap swaps jump across equal elements).",
          ],
        },
      ],
      importantPoints: [
        {
          title: "Final Pass Must Have gap = 1",
          detail:
            "Every valid gap sequence must terminate at gap = 1, guaranteeing the entire array becomes strictly sorted.",
        },
        {
          title: "Why It Outperforms Standard Insertion Sort",
          detail:
            "A single gap-h swap fixes up to h inversions simultaneously, whereas Insertion Sort fixes only 1 inversion per swap.",
        },
        {
          title: "No Recursion Overhead",
          detail:
            "Unlike Quick Sort or Merge Sort, Shell Sort uses pure nested loops with O(1) memory, making it ideal for constrained embedded devices.",
        },
      ],
      example: {
        title: "Step-by-Step Trace on A = [35, 33, 42, 10, 14, 19, 27, 44] (n = 8)",
        steps: [
          "Pass 1 (gap = 8/2 = 4): Compare pairs (0,4)=(35,14), (1,5)=(33,19), (2,6)=(42,27), (3,7)=(10,44). Swapping out-of-order pairs produces: [14, 19, 27, 10, 35, 33, 42, 44].",
          "Pass 2 (gap = 4/2 = 2): Even indices (0,2,4,6) = [14, 27, 35, 42] stay unchanged; odd indices (1,3,5,7) = [19, 10, 33, 44] sort to [10, 19, 33, 44]. Array becomes: [14, 10, 27, 19, 35, 33, 42, 44].",
          "Pass 3 (gap = 2/2 = 1): Standard Insertion Sort makes just 3 adjacent shifts (10 before 14, 19 before 27, 33 before 35) → [10, 14, 19, 27, 33, 35, 42, 44].",
        ],
        finalResult: "Sorted output = [10, 14, 19, 27, 33, 35, 42, 44].",
      },
      prosAndCons: {
        advantages: [
          "Very low memory footprint: O(1) auxiliary space with zero recursion stack.",
          "Significantly faster than Insertion Sort and Bubble Sort on medium arrays.",
        ],
        disadvantages: [
          "Unstable sorting algorithm.",
          "Asymptotically slower than O(n log n) algorithms like Merge Sort or Heap Sort for very large datasets.",
        ],
      },
      applications: [
        "Embedded firmware and microcontrollers where recursion stack or extra RAM cannot be allocated.",
        "Used inside uClibc and historical Linux kernel subsystems for small/medium buffers.",
      ],
      conclusion:
        "Shell Sort bridges simple quadratic sorts and O(n log n) divide-and-conquer sorts by diminishing gap increments to eliminate long-range inversions efficiently in O(1) space.",
      hinglishExplanation: {
        overview:
          "Shell Sort syllabus me explicitly diya gaya hai. Agar exam me short note ya 7-mark question aaye ki 'Insertion Sort ko fast kaise banaya gaya?', to jawab Shell Sort hai!",
        coreConcept: [
          {
            heading: "Shell Sort Insertion Sort se better kyun hai?",
            explanation:
              "Normal Insertion Sort me agar sabse chhota number bilkul end me baitha ho to use aage aane ke liye ek-ek kadam swap hona padta hai (n steps). Shell Sort me hum pehle bade gap (jaise n/2) par elements ko compare aur swap karte hain. Isse chhote elements lambi chhalang lagakar aage aa jate hain. Jab gap ghatte-ghatte 1 par aata hai, array lagbhag pehle se sort ho chuka hota hai!",
          },
          {
            heading: "Gap Sequence aur Complexity",
            explanation:
              "Original Shell sequence (n/2, n/4, ..., 1) ki worst-case complexity O(n²) hoti hai, lekin Knuth ya Hibbard sequence (1, 3, 7, 15...) use karne par yeh O(n^(3/2)) tak improve ho jati hai. Yeh O(1) extra space leta hai par unstable hota hai.",
            examTip:
              "Agar question me gap sequence na diya ho to h = n/2, n/4, ..., 1 use karke dry run dikhana sabse safe aur clean rehta hai.",
          },
        ],
        workedExampleSummary:
          "n = 8 wale array [35, 33, 42, 10, 14, 19, 27, 44] par pehle gap=4 par pairs sort hue, phir gap=2 par even/odd sublists sort hui, aur finally gap=1 par sirf 3 chhote shifts me poora array sort ho gaya.",
        examWritingStrategy: [
          "Code likhte waqt insertion sort wale inner while loop me sirf '1' ki jagah 'gap' likhna yaad rakho.",
          "Kam se kam 2–3 gap sequences (Shell, Hibbard, Knuth) aur unki complexities zaroor mention karo.",
        ],
      },
    },
  ],
  shortQuestions: [
    {
      id: "u1-sq-random-quicksort",
      question: "Why is Randomized Quick Sort preferred over deterministic Quick Sort?",
      marks: 2,
      origin: "Practice",
      englishAnswer:
        "Deterministic Quick Sort (e.g., always choosing last element as pivot) hits O(n²) worst-case time on already-sorted or reverse-sorted inputs. Randomized Quick Sort picks a random pivot, ensuring expected Θ(n log n) runtime for ALL input arrangements.",
      hinglishExplanation:
        "Normal Quick Sort pehle se sorted array par O(n²) me slow ho jata hai. Random pivot lene se har tarah ke input par expected time Θ(n log n) milta hai.",
    },
    {
      id: "u1-sq-order-stat",
      question: "Define Order Statistics with an example.",
      marks: 2,
      origin: "Practice",
      englishAnswer:
        "The i-th order statistic of an n-element set is the i-th smallest element. For {4, 9, 2, 7, 5}, the 1st order statistic is 2 (minimum), the 3rd order statistic is 5 (median), and the 5th is 9 (maximum).",
      hinglishExplanation:
        "Kisi n elements ke set me i-th sabse chhota element i-th order statistic kehlata hai. Jaise {4, 9, 2, 7, 5} me 1st order statistic 2 (min) aur 3rd order statistic 5 (median) hai.",
    },
  ],
};

