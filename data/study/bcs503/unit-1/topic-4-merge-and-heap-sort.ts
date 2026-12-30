import { TopicStudyModule } from "../../../../types/study";

export const topic4MergeAndHeapSort: TopicStudyModule = {
  id: "u1-merge-heap-comparison",
  order: 4,
  title: "Merge Sort, Heap Sort & Comparison of Sorting Algorithms",
  syllabusTag: "Merge Sort, Heap Sort, Comparison of Sorting Algorithms",
  estimatedMinutes: 55,
  priority: "Very Important",
  topicIntroduction: {
    english:
      "Merge Sort and Heap Sort guarantee O(n log n) worst-case runtime, avoiding Quick Sort's quadratic pitfall. Together with stability classification and the Decision Tree Ω(n log n) lower-bound proof, these topics represent high-frequency AKTU PYQs across consecutive exam sessions.",
    hinglish:
      "Merge Sort aur Heap Sort dono guaranteed O(n log n) worst-case sorting algorithms hain. AKTU exams me Merge Sort ka array trace {23, 11, 5, 15, 68, 31, 4, 17} aur Stable vs Unstable sorting par baar-baar direct questions aaye hain. Is topic me hum Merge Sort, Heap Sort aur sabhi Sorting Algorithms ka poora comparison + Decision Tree lower bound proof padhenge.",
  },
  keyDefinitions: [
    {
      term: "Merge Sort",
      english:
        "A stable, Divide-and-Conquer sorting algorithm that splits the array recursively into halves, sorts each half, and merges two sorted subarrays in Θ(n) time.",
      hinglish:
        "Merge Sort ek stable Divide-and-Conquer algorithm hai jo array ko aadha-aadha divide karta rehta hai aur phir sorted halves ko merge karke poora sorted array banata hai.",
    },
    {
      term: "Binary Max-Heap",
      english:
        "A nearly complete binary tree stored in an array where every node i (except root) satisfies A[PARENT(i)] ≥ A[i], keeping the largest element at the root.",
      hinglish:
        "Max-Heap ek aisa complete binary tree hota hai jahan har parent node apne dono children se bada ya barabar hota hai, isliye sabse bada element root (index 1) par rehta hai.",
    },
    {
      term: "Stable Sorting Algorithm",
      english:
        "A sorting algorithm that preserves the relative ordering of records with equal keys as they appeared in the original input array.",
      hinglish:
        "Agar array me do equal values hon (jaise do 5s), aur sort hone ke baad bhi pehle wala 5 dusre wale 5 se pehle hi rahe, toh use Stable Sort kehte hain.",
    },
    {
      term: "In-Place Sorting Algorithm",
      english:
        "A sorting algorithm that rearranges elements within the original array using at most O(1) (or O(log n) stack) extra memory.",
      hinglish:
        "Jo sorting algorithm extra O(n) array banaye bina input array ke andar hi sorting kar de (jaise Heap Sort aur Quick Sort), use In-Place Sort kehte hain.",
    },
  ],
  diagrams: [
    {
      id: "mergesort-pyq-tree",
      title: "Merge Sort Divide & Combine Tree on AKTU PYQ {23, 11, 5, 15, 68, 31, 4, 17}",
      caption: "Top-down recursive splitting followed by bottom-up sorted merging.",
    },
    {
      id: "max-heap-mapping",
      title: "Binary Max-Heap Tree & 1-Based Array Index Mapping",
      caption: "Parent-child index formulas used directly in MAX-HEAPIFY and BUILD-MAX-HEAP.",
    },
    {
      id: "decision-tree-lower-bound",
      title: "Comparison Sort Decision Tree (Ω(n log n) Lower Bound Proof)",
      caption: "Any comparison sort must distinguish among n! permutations using binary comparison nodes.",
    },
  ],
  examAnswers: [
    {
      id: "u1-mergesort-pyq",
      question:
        "Write the Merge Sort algorithm, prove its worst-case time complexity, and sort the following sequence step-by-step: {23, 11, 5, 15, 68, 31, 4, 17}.",
      marks: 7,
      priority: "Very Important",
      origin: "Actual PYQ",
      examReference: "KCS503 2021-22, 2022-23 & 2023-24 · 10 Marks (7M eq.)",
      relevantTopic: "Merge Sort",
      whyImportant:
        "Verbatim repeated AKTU PYQ across three separate examination years with the exact sequence {23, 11, 5, 15, 68, 31, 4, 17}.",
      introduction:
        "Merge Sort, designed by John von Neumann in 1945, exemplifies the Divide-and-Conquer paradigm. Unlike Quick Sort, its splitting step never depends on data values, guaranteeing Θ(n log n) runtime across best, average, and worst cases.",
      definition:
        "Merge Sort is a stable, comparison-based Divide-and-Conquer sorting algorithm that divides an array of size n into two halves of size ⌊n/2⌋ and ⌈n/2⌉, recursively sorts both, and combines them using a linear-time MERGE procedure.",
      mainExplanation: [
        {
          heading: "1. MERGE-SORT and MERGE Algorithms",
          paragraphs: [
            "MERGE-SORT handles recursive division until subarrays reach size 1 (base case), while MERGE uses two temporary arrays L and R (plus sentinel ∞ or boundary checks) to merge two sorted halves back into A[p..r].",
          ],
          codeBlock: {
            title: "MERGE-SORT(A, p, r) & MERGE(A, p, q, r)",
            language: "text",
            code: `MERGE-SORT(A, p, r)
1. if p < r
2.     q = floor((p + r) / 2)
3.     MERGE-SORT(A, p, q)
4.     MERGE-SORT(A, q + 1, r)
5.     MERGE(A, p, q, r)

MERGE(A, p, q, r)
1. n1 = q - p + 1,  n2 = r - q
2. Create arrays L[1..n1 + 1] and R[1..n2 + 1]
3. Copy A[p..q] into L[1..n1] and A[q+1..r] into R[1..n2]
4. L[n1 + 1] = ∞,  R[n2 + 1] = ∞
5. i = 1,  j = 1
6. for k = p to r
7.     if L[i] <= R[j]       // '<=' preserves stability!
8.         A[k] = L[i]; i = i + 1
9.     else
10.        A[k] = R[j]; j = j + 1`,
          },
        },
        {
          heading: "2. Worst-Case Time Complexity Proof — Θ(n log n)",
          paragraphs: [
            "Dividing computes midpoint q in Θ(1). Two recursive calls take 2T(n/2). Merging n elements across L and R takes Θ(n). Thus for all inputs (best, average, and worst):",
            "T(n) = 2T(n/2) + Θ(n), with T(1) = Θ(1).",
            "Applying Master Theorem: a = 2, b = 2, f(n) = Θ(n). Since n^(log_b a) = n^(log₂ 2) = n = Θ(f(n)), Case 2 applies and gives T(n) = Θ(n log n).",
          ],
        },
        {
          heading: "3. Space Complexity & Stability",
          paragraphs: [
            "Temporary arrays L and R require Θ(n) auxiliary space (plus O(log n) recursion stack), so Merge Sort is NOT in-place. Because line 7 uses L[i] ≤ R[j], equal elements from the left half are placed before those from the right half, ensuring Merge Sort is strictly stable.",
          ],
        },
      ],
      importantPoints: [
        {
          title: "Consistent Performance",
          detail:
            "Best = Average = Worst = Θ(n log n); already sorted or reverse-sorted inputs cannot degrade Merge Sort.",
        },
        {
          title: "Auxiliary Space Limitation",
          detail:
            "Requires O(n) extra memory for merging arrays (though linked lists can be merged in O(1) extra pointer space).",
        },
        {
          title: "Crucial <= Condition",
          detail:
            "Writing `<` instead of `<=` during MERGE breaks stability when equal elements occur across halves.",
        },
      ],
      diagram: {
        id: "mergesort-pyq-tree",
        title: "Merge Sort Execution Tree on {23, 11, 5, 15, 68, 31, 4, 17}",
        caption: "Complete AKTU PYQ trace showing both divide and merge phases.",
      },
      example: {
        title: "AKTU PYQ Trace on A = {23, 11, 5, 15, 68, 31, 4, 17}",
        steps: [
          "Divide Phase 1: Split into Left = [23, 11, 5, 15] and Right = [68, 31, 4, 17].",
          "Divide Phase 2 (Left): [23, 11] → [23], [11];  [5, 15] → [5], [15].",
          "Merge Phase (Left pairs): [23] + [11] → [11, 23];  [5] + [15] → [5, 15].",
          "Merge Phase (Left quad): Merge [11, 23] and [5, 15] → [5, 11, 15, 23].",
          "Divide Phase 2 (Right): [68, 31] → [68], [31];  [4, 17] → [4], [17].",
          "Merge Phase (Right pairs): [68] + [31] → [31, 68];  [4] + [17] → [4, 17].",
          "Merge Phase (Right quad): Merge [31, 68] and [4, 17] → [4, 17, 31, 68].",
          "Final Combine: Merge [5, 11, 15, 23] and [4, 17, 31, 68] element-by-element → [4, 5, 11, 15, 17, 23, 31, 68].",
        ],
        finalResult: "Sorted Sequence = {4, 5, 11, 15, 17, 23, 31, 68}.",
      },
      prosAndCons: {
        advantages: [
          "Guaranteed Θ(n log n) worst-case runtime.",
          "Stable sorting algorithm; ideal for external disk sorting and linked lists.",
        ],
        disadvantages: [
          "Needs Θ(n) extra array space.",
          "Slower cache performance than Quick Sort for small in-memory arrays.",
        ],
      },
      applications: [
        "External Merge Sort for sorting multi-gigabyte database files larger than RAM.",
        "Sorting linked lists (Java/Python Timsort hybrid uses Merge Sort ideas for object references where stability is mandatory).",
      ],
      conclusion:
        "Merge Sort delivers a predictable Θ(n log n) runtime and guaranteed stability at the cost of Θ(n) auxiliary space, making it indispensable for external sorting and stable object sorting.",
      hinglishExplanation: {
        overview:
          "Yeh AKTU ka sabse zyada baar repeat hua question hai — 2021-22, 2022-23 aur 2023-24 teeno saal me Merge Sort par question aaya hai, aur {23, 11, 5, 15, 68, 31, 4, 17} wala array do baar exact same pucha gaya!",
        coreConcept: [
          {
            heading: "Merge Sort ke 3 Steps",
            explanation:
              "1) Divide: Array ko middle index q = (p+r)/2 se do barabar tukdon me todte jao jab tak 1-1 element na bache. 2) Conquer: Left aur right halves ko recursively sort karo. 3) Combine (MERGE): Do sorted subarrays L aur R ko compare karke ek naye sorted array me bharo. Yaad rakho line `L[i] <= R[j]` ki wajah se hi Merge Sort stable hota hai!",
          },
          {
            heading: "Complexity Proof — Θ(n log n)",
            explanation:
              "Har step me 2 recursive calls aate hain n/2 size ke aur merge karne me n operations lagte hain. Isse recurrence T(n) = 2T(n/2) + Θ(n) banti hai. Master Theorem ke Case 2 se iska answer Θ(n log n) aata hai — chahe array sorted ho, reverse ho ya random ho!",
            examTip:
              "Dry run karte waqt top-down split tree aur bottom-up merge tree bilkul clear draw karo — examiner tree dekh kar hi samajh jata hai ki step-by-step logic sahi hai.",
          },
        ],
        workedExampleSummary:
          "Pehle {23,11,5,15} aur {68,31,4,17} me tode. Left side pairs [11,23] aur [5,15] merge hokar [5,11,15,23] bane. Right side pairs [31,68] aur [4,17] merge hokar [4,17,31,68] bane. Aakhri merge me dono judkar {4, 5, 11, 15, 17, 23, 31, 68} ban gaye.",
        examWritingStrategy: [
          "MERGE aur MERGE-SORT dono pseudocode likho.",
          "Master Theorem Case 2 proof 3–4 lines me neat likho.",
          "Space complexity O(n) aur Stability reason ('<=') zaroor mention karo.",
        ],
      },
    },
    {
      id: "u1-heapsort-complete",
      question:
        "Explain Binary Max-Heap, MAX-HEAPIFY, BUILD-MAX-HEAP, and HEAPSORT algorithms. Prove why Heap Sort runs in O(n log n) time and sort the array A = {4, 10, 3, 5, 1} step-by-step.",
      marks: 7,
      priority: "Important",
      origin: "Predicted",
      examReference: "Core Syllabus + 2M PYQ Derivation",
      relevantTopic: "Heap Sort",
      whyImportant:
        "Combines 2-mark complexity derivations frequently seen in Section A with 7-mark heap construction and array sorting numericals.",
      introduction:
        "Heap Sort combines the best attributes of Merge Sort and Insertion Sort: like Merge Sort, its worst-case runtime is O(n log n), and like Insertion Sort, it sorts completely in-place using O(1) auxiliary space.",
      definition:
        "Heap Sort is an in-place, unstable comparison sorting algorithm that converts the input array into a Binary Max-Heap and repeatedly extracts the maximum element from the root to the end of the array.",
      mainExplanation: [
        {
          heading: "1. Array Representation of Binary Heap (1-Indexed)",
          paragraphs: [
            "For an array A[1..n] representing a nearly complete binary tree: PARENT(i) = ⌊i/2⌋, LEFT(i) = 2i, RIGHT(i) = 2i + 1. All indices from ⌊n/2⌋ + 1 to n are leaf nodes.",
          ],
        },
        {
          heading: "2. MAX-HEAPIFY, BUILD-MAX-HEAP & HEAPSORT Pseudocode",
          paragraphs: [
            "MAX-HEAPIFY assumes left and right subtrees of i are already max-heaps and floats A[i] down until the max-heap property holds. BUILD-MAX-HEAP invokes MAX-HEAPIFY bottom-up on all non-leaf nodes from ⌊n/2⌋ down to 1.",
          ],
          codeBlock: {
            title: "Complete Heap Sort Algorithms",
            language: "text",
            code: `MAX-HEAPIFY(A, i, heapSize)
1. l = 2*i,  r = 2*i + 1,  largest = i
2. if l <= heapSize and A[l] > A[largest] then largest = l
3. if r <= heapSize and A[r] > A[largest] then largest = r
4. if largest != i
5.     swap A[i] with A[largest]
6.     MAX-HEAPIFY(A, largest, heapSize)

BUILD-MAX-HEAP(A, n)
1. for i = floor(n / 2) downto 1
2.     MAX-HEAPIFY(A, i, n)

HEAPSORT(A, n)
1. BUILD-MAX-HEAP(A, n)
2. for i = n downto 2
3.     swap A[1] with A[i]
4.     heapSize = i - 1
5.     MAX-HEAPIFY(A, 1, heapSize)`,
          },
        },
        {
          heading: "3. Time & Space Complexity Proof",
          paragraphs: [
            "• MAX-HEAPIFY(i): Moves down at most the height h of node i, taking O(log n) worst-case time.",
            "• BUILD-MAX-HEAP: Although called n/2 times, most nodes are near the bottom with tiny height (at height h there are at most ⌈n / 2^(h+1)⌉ nodes). Summing Σ(h=0 to ⌊log n⌋) (n / 2^(h+1))·O(h) = O(n · Σ h/2^h) = O(2n) = O(n) linear time!",
            "• HEAPSORT Extraction Loop: Runs (n - 1) times, each swapping in O(1) and calling MAX-HEAPIFY(1) in O(log n) → O(n log n).",
            "• Total Time: O(n) + O(n log n) = O(n log n) in best, average, and worst cases. Auxiliary Space: O(1) (with iterative heapify).",
          ],
        },
      ],
      importantPoints: [
        {
          title: "Why BUILD-MAX-HEAP is O(n), Not O(n log n)",
          detail:
            "Half the nodes are leaves (height 0), a quarter have height 1, and only 1 node (root) has height log n; the convergent series Σ h/2^h = 2 proves tight O(n) time.",
        },
        {
          title: "Unstable Nature",
          detail:
            "Swapping root A[1] to A[i] across the heap breaks relative ordering of duplicate keys.",
        },
        {
          title: "Priority Queue Foundation",
          detail:
            "The same heap primitives power O(log n) priority queues used in Dijkstra's, Prim's, and OS schedulers.",
        },
      ],
      diagram: {
        id: "max-heap-mapping",
        title: "Max-Heap Tree Structure & Array Index Mapping",
        caption: "Visualizing parent-child index arithmetic inside A[1..n].",
      },
      example: {
        title: "Heap Sort Step-by-Step Trace on A = [4, 10, 3, 5, 1] (n = 5)",
        steps: [
          "Phase 1 — BUILD-MAX-HEAP (start at i = ⌊5/2⌋ = 2 down to 1):",
          "  • i = 2 (val 10, children 5, 1): 10 ≥ 5, 1 → [4, 10, 3, 5, 1].",
          "  • i = 1 (val 4, children 10, 3): swap 4 ↔ 10 → [10, 4, 3, 5, 1]; sift down 4 at i = 2 (children 5, 1): swap 4 ↔ 5 → Max-Heap = [10, 5, 3, 4, 1].",
          "Phase 2 — Extract Maximum & Heapify:",
          "  • Swap A[1]=10 with A[5]=1 → [1, 5, 3, 4 | 10], heapSize=4 → MAX-HEAPIFY(1) → [5, 4, 3, 1 | 10].",
          "  • Swap A[1]=5 with A[4]=1 → [1, 4, 3 | 5, 10], heapSize=3 → MAX-HEAPIFY(1) → [4, 1, 3 | 5, 10].",
          "  • Swap A[1]=4 with A[3]=3 → [3, 1 | 4, 5, 10], heapSize=2 → MAX-HEAPIFY(1) → [3, 1 | 4, 5, 10].",
          "  • Swap A[1]=3 with A[2]=1 → [1 | 3, 4, 5, 10] → Complete.",
        ],
        finalResult: "Sorted Array = [1, 3, 4, 5, 10].",
      },
      prosAndCons: {
        advantages: [
          "Guaranteed O(n log n) worst-case time AND O(1) auxiliary space.",
          "Ideal when memory is tight and worst-case O(n²) cannot be tolerated.",
        ],
        disadvantages: [
          "Poor CPU cache locality compared to Quick Sort because jumps (i → 2i) skip across memory.",
          "Not a stable sort.",
        ],
      },
      applications: [
        "Memory-constrained systems needing guaranteed O(n log n) without O(n) extra RAM.",
        "Implementing Priority Queues, top-k elements, and Introsort fallback (C++ std::sort switches to Heap Sort when Quick Sort recursion exceeds 2 log n).",
      ],
      conclusion:
        "Heap Sort achieves worst-case O(n log n) time in strictly O(1) auxiliary space by building a Max-Heap in O(n) time and performing n - 1 logarithmic root extractions.",
      hinglishExplanation: {
        overview:
          "Heap Sort dono duniya ka best blend deta hai: Merge Sort jaisi guaranteed O(n log n) speed aur Quick Sort/Insertion jaisi O(1) extra memory! AKTU Section A (2 marks) me iski complexity derivation aur Section B/C (7 marks) me numerical array sorting pucha jata hai.",
        coreConcept: [
          {
            heading: "Array ko Tree kaise maante hain?",
            explanation:
              "Bina pointers ke array ko hi binary tree ki tarah use kiya jata hai: agar node index i par hai (1-based indexing), to uska left child 2i par, right child 2i+1 par aur parent ⌊i/2⌋ par hota hai. Max-Heap rule: har parent apne dono children se bada ya barabar hona chahiye.",
          },
          {
            heading: "BUILD-MAX-HEAP O(n) me kaise ban jata hai?",
            explanation:
              "Leaf nodes (index n/2 + 1 se n tak) pehle se 1-node ke valid heap hote hain, isliye unhe chhedne ki zaroorat nahi! Hum sirf n/2 se 1 tak ulta loop chalakar MAX-HEAPIFY karte hain. Kyunki niche ke zyada nodes ko 0 ya 1 step hi niche jaana padta hai, total sum O(n) aata hai!",
          },
          {
            heading: "HEAPSORT extraction loop",
            explanation:
              "Sabse bada element hamesha root A[1] par hota hai. Usko array ke aakhri element A[i] se swap karo, heap ka size 1 kam karo, aur root par MAX-HEAPIFY(1) chala do. Har baar O(log n) me naya max root par aa jata hai. Total time = O(n) + (n-1)×O(log n) = O(n log n).",
            examTip:
              "Dry run me har extraction ke baad sorted tail ko vertical bar `|` se alag dikhao (jaise `[5, 4, 3, 1 | 10]`) — examiner ko turant clear dikhta hai ki heap size ghat raha hai.",
          },
        ],
        workedExampleSummary:
          "[4, 10, 3, 5, 1] ko pehle BUILD-MAX-HEAP se [10, 5, 3, 4, 1] banaya. Phir 10 ko end me bheja aur heapify se 5 upar aaya; phir 5 end me bheja; aise karte-karte [1, 3, 4, 5, 10] sort ho gaya.",
        examWritingStrategy: [
          "1-based index formulas (PARENT, LEFT, RIGHT) box me likho.",
          "BUILD-MAX-HEAP ka O(n) proof aur HEAPSORT ka O(n log n) sum clear dikhao.",
          "Binary tree diagrams step-by-step draw karo agar numerical array chhota ho.",
        ],
      },
    },
    {
      id: "u1-sorting-comparison-lower-bound",
      question:
        "What is a stable sorting algorithm? Classify sorting algorithms into stable vs unstable and in-place vs non-in-place, compare Shell, Quick, Merge, Heap, and Linear-time sorts, and prove the Ω(n log n) lower bound for comparison-based sorting.",
      marks: 7,
      priority: "Important",
      origin: "Actual PYQ",
      examReference: "KCS503 2023-24 (Stability) + Comparison Lower Bound",
      relevantTopic: "Comparison of Sorting Algorithms",
      whyImportant:
        "Directly answers the verified AKTU 2023-24 question on sorting stability AND covers the official syllabus topic 'Comparison of Sorting Algorithms' + Decision Tree lower bound.",
      introduction:
        "Choosing the right sorting algorithm requires balancing asymptotic time complexity, auxiliary memory, stability, and input characteristics. Furthermore, proving the fundamental Ω(n log n) comparison limit explains why non-comparison linear sorting algorithms are even necessary.",
      definition:
        "A sorting algorithm is stable if whenever two records A[i] and A[j] have equal keys (A[i] = A[j] with i < j), A[i] continues to appear before A[j] in the sorted output. A comparison-based sort determines relative order solely via pairwise comparisons (a_i ≤ a_j).",
      mainExplanation: [
        {
          heading: "1. Stable vs Unstable Classification (AKTU 2023-24 PYQ)",
          paragraphs: [
            "• Stable Sorting Algorithms: Insertion Sort, Bubble Sort, Merge Sort, Counting Sort, Radix Sort, Bucket Sort. Why it matters: When sorting student records first by name and then by grade, stability ensures students with the same grade remain sorted alphabetically.",
            "• Unstable Sorting Algorithms: Quick Sort, Heap Sort, Shell Sort, Selection Sort (standard). Why: Long-range swaps jump equal elements past each other.",
          ],
        },
        {
          heading: "2. Comprehensive Sorting Comparison Summary",
          paragraphs: [
            "• Shell Sort: Best O(n log n), Avg O(n^(1.3–1.5)), Worst O(n²) / O(n^(3/2)) [gap dependent], Space O(1), In-Place: Yes, Stable: No.",
            "• Quick Sort: Best O(n log n), Avg O(n log n), Worst O(n²), Space O(log n) stack, In-Place: Yes, Stable: No.",
            "• Merge Sort: Best/Avg/Worst Θ(n log n), Space Θ(n), In-Place: No, Stable: Yes.",
            "• Heap Sort: Best/Avg/Worst Θ(n log n), Space O(1), In-Place: Yes, Stable: No.",
            "• Counting Sort: Θ(n + k) all cases, Space Θ(n + k), In-Place: No, Stable: Yes.",
            "• Radix Sort: Θ(d(n + k)) all cases, Space Θ(n + k), In-Place: No, Stable: Yes.",
            "• Bucket Sort: Avg Θ(n + k), Worst O(n²), Space Θ(n + k), In-Place: No, Stable: Yes.",
          ],
        },
        {
          heading: "3. Decision Tree Proof of Ω(n log n) Lower Bound",
          paragraphs: [
            "Every comparison-based sorting algorithm on n distinct elements can be modeled as a binary Decision Tree where each internal node represents a comparison (a_i ≤ a_j), and each leaf represents a valid sorted permutation of the n elements.",
            "1) Because any of the n! input permutations could be the sorted order, the decision tree must have at least L ≥ n! reachable leaves.",
            "2) A binary tree of height h has at most 2^h leaves: therefore 2^h ≥ L ≥ n!.",
            "3) Taking log₂ on both sides: h ≥ log₂(n!). By Stirling's approximation (n! > (n/e)^n), log₂(n!) = Ω(n log n).",
            "4) Since height h equals the worst-case number of comparisons, every comparison-based sorting algorithm requires Ω(n log n) comparisons in the worst case!",
          ],
        },
      ],
      importantPoints: [
        {
          title: "Optimal Comparison Sorts",
          detail:
            "Merge Sort and Heap Sort are asymptotically optimal comparison sorts because their O(n log n) upper bound matches the Ω(n log n) lower bound.",
        },
        {
          title: "Linked List vs Array Preference",
          detail:
            "Merge Sort is preferred for linked lists (O(1) pointer re-linking, no random access needed), whereas Quick Sort excels on arrays (sequential cache locality).",
        },
        {
          title: "Bypassing the Lower Bound",
          detail:
            "Counting, Radix, and Bucket Sort bypass Ω(n log n) ONLY because they do not rely solely on element comparisons.",
        },
      ],
      diagram: {
        id: "decision-tree-lower-bound",
        title: "Decision Tree Model Proving Ω(n log n) Lower Bound",
        caption: "Minimum tree height h required to separate all n! input permutations.",
      },
      example: {
        title: "Practical Stability Trace on Key-Value Records",
        steps: [
          "Input pairs (score, tag): [(80, 'A'), (95, 'B'), (80, 'C'), (70, 'D')].",
          "Stable Sort (Merge Sort) output: [(70, 'D'), (80, 'A'), (80, 'C'), (95, 'B')] — 'A' stays before 'C'.",
          "Unstable Sort (Quick/Heap Sort) may output: [(70, 'D'), (80, 'C'), (80, 'A'), (95, 'B')] — relative order of equal keys 80 flipped.",
        ],
        finalResult: "Stability preserves multi-key tie-breaking order.",
      },
      conclusion:
        "Understanding stability, space-time tradeoffs, and the decision-tree Ω(n log n) lower bound allows engineers to choose the optimal sorting technique for every hardware and data scenario.",
      hinglishExplanation: {
        overview:
          "AKTU 2023-24 me direct pucha gaya tha ki Stable Sort kya hota hai aur kaunse algorithms stable vs unstable hote hain. Saath hi Comparison of Sorting Algorithms aur Decision Tree lower bound bhi Unit 1 syllabus ka core hissa hai.",
        coreConcept: [
          {
            heading: "Stable vs Unstable kaise yaad rakhein?",
            explanation:
              "Agar input me do barabar keys hon — jaise `(80, A)` aur `(80, C)` — aur sort hone ke baad bhi A hamesha C se pehle rahe to sort Stable hai. Merge, Insertion, Bubble, Counting, Radix, Bucket sab STABLE hain. Quick, Heap, Shell, Selection sab UNSTABLE hain (kyunki yeh door ke elements ko swap karte hain).",
          },
          {
            heading: "Ω(n log n) Lower Bound ka Decision Tree Proof (4 Lines)",
            explanation:
              "Koi bhi algorithm jo sirf `a < b` comparison se sort karta hai, uska ek binary tree banta hai jiske leaves par saare n! possible sorted answers aate hain. Height h ke binary tree me max 2^h leaves ho sakti hain. Isliye 2^h ≥ n! → h ≥ log₂(n!) = Ω(n log n)! Iska matlab koi bhi comparison sort worst case me n log n se tez nahi chal sakta!",
            examTip:
              "Comparison table poori banao (Best, Avg, Worst, Space, Stable, In-Place) + 3-element Decision Tree diagram draw karo — full 7 marks milenge.",
          },
        ],
        workedExampleSummary:
          "Records [(80,'A'), (95,'B'), (80,'C'), (70,'D')] ko sort karne par Merge Sort (80,'A') ko (80,'C') se pehle rakhta hai (stable), jabki unstable sort inka order palat sakta hai.",
        examWritingStrategy: [
          "Stability ka real-life example (jaise marks ke baad name se sort karna) likho.",
          "Comparison table neat columns ke sath draw karo.",
          "2^h ≥ n! inequality aur Stirling/log(n!) = Ω(n log n) step highlight karo.",
        ],
      },
    },
  ],
  shortQuestions: [
    {
      id: "u1-sq-heapsort-complexity",
      question: "Derive the time complexity of Heap Sort.",
      marks: 2,
      origin: "Actual PYQ",
      examReference: "Section A AKTU PYQ",
      englishAnswer:
        "BUILD-MAX-HEAP takes O(n) time. The extraction loop runs (n - 1) times, each performing an O(1) swap followed by MAX-HEAPIFY in O(log n) time. Thus total time = O(n) + (n - 1)·O(log n) = O(n log n) in all cases.",
      hinglishExplanation:
        "BUILD-MAX-HEAP O(n) time leta hai, aur uske baad (n-1) baar root nikal kar MAX-HEAPIFY O(log n) chalta hai. Total time = O(n) + O(n log n) = O(n log n).",
    },
    {
      id: "u1-sq-merge-vs-quick-ds",
      question: "Why is Merge Sort preferred for linked lists while Quick Sort is preferred for arrays?",
      marks: 2,
      origin: "Practice",
      englishAnswer:
        "Linked lists lack O(1) random indexing (making Quick Sort's partition slow/awkward) and can be merged in O(1) extra space by relinking pointers in Merge Sort. Arrays support fast random access and sequential cache-friendly partitioning in Quick Sort with O(1) array space.",
      hinglishExplanation:
        "Linked list me pointers change karke O(1) extra space me Merge ho jata hai aur random access nahi hota; jabki arrays me Quick Sort cache-friendly aur in-place (bina extra array) bahut fast chalta hai.",
    },
  ],
};

