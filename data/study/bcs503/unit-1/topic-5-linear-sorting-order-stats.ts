import { TopicStudyModule } from "../../../../types/study";

export const topic5LinearSortingOrderStats: TopicStudyModule = {
  id: "u1-linear-sorting-order-stats",
  order: 5,
  title: "Sorting in Linear Time & Linear-Time Order Statistics",
  syllabusTag: "Sorting in Linear Time (Counting, Radix, Bucket) & Order Statistics",
  estimatedMinutes: 50,
  priority: "Very Important",
  topicIntroduction: {
    english:
      "Comparison-based sorting cannot beat the Ω(n log n) barrier. However, when keys are restricted integers or uniformly distributed floats, non-comparison algorithms (Counting Sort, Radix Sort, Bucket Sort) sort in O(n) linear time. Similarly, Order Statistics can locate the i-th smallest element in O(n) time without fully sorting the array.",
    hinglish:
      "Jab humne padha ki koi bhi comparison sort Ω(n log n) se tez nahi ho sakta, to Linear Time O(n) sorting kaise hoti hai? Jawab hai: element-to-element comparison (`a < b`) kiye bina keys ki values ya digits use karke! Counting Sort (AKTU 2022-23 aur 2023-24 ka exact repeated PYQ!), Radix Sort, Bucket Sort aur Order Statistics Selection is topic me cover hote hain.",
  },
  keyDefinitions: [
    {
      term: "Counting Sort",
      english:
        "A non-comparison, stable linear-time sorting algorithm for integers in range [0..k] that counts element frequencies and computes prefix sums to place elements directly in O(n + k) time.",
      hinglish:
        "Counting Sort bina comparisons ke har number ki frequency aur cumulative prefix sum count karke uski exact index position nikal leta hai; time complexity O(n + k) hoti hai.",
    },
    {
      term: "Radix Sort",
      english:
        "A non-comparison sorting algorithm that sorts d-digit numbers digit-by-digit from Least Significant Digit (LSD) to Most Significant Digit (MSD) using a stable sort (like Counting Sort) per pass in Θ(d(n + k)) time.",
      hinglish:
        "Radix Sort numbers ko ek-ek digit karke sort karta hai — pehle units place, phir tens, phir hundreds (LSD se MSD) — har pass me ek stable sort (Counting Sort) use karke.",
    },
    {
      term: "Bucket Sort",
      english:
        "A distribution sort that partitions the interval [0, 1) into n equal-sized buckets, scatters inputs, sorts each small bucket via Insertion Sort, and concatenates them in Θ(n) expected time.",
      hinglish:
        "Bucket Sort uniformly distributed numbers ko n buckets me baant deta hai, har chhote bucket ko Insertion Sort se sort karta hai, aur buckets ko jodkar O(n) average time me output deta hai.",
    },
    {
      term: "RANDOMIZED-SELECT",
      english:
        "A divide-and-conquer selection algorithm based on Quick Sort partitioning that recurses into only ONE side containing the i-th smallest element, achieving Θ(n) expected time.",
      hinglish:
        "Poore array ko sort kiye bina i-th smallest element dhundhne ke liye QuickSort partition chalakar sirf ek side recurse karna — iska expected time O(n) hota hai.",
    },
  ],
  diagrams: [
    {
      id: "counting-sort-pipeline",
      title: "Counting Sort 4-Stage Pipeline on AKTU PYQ A = [2, 5, 3, 0, 2, 3, 0, 3]",
      caption: "Shows Input A, Frequency C, Prefix Sum C, and Stable Backward Scan Output B.",
    },
    {
      id: "radix-sort-passes",
      title: "Radix Sort Digit-by-Digit Passes (LSD → MSD)",
      caption: "Each digit pass preserves relative order of earlier passes due to Counting Sort stability.",
    },
  ],
  examAnswers: [
    {
      id: "u1-counting-sort-pyq",
      question:
        "Write the Counting Sort algorithm and illustrate its step-by-step operation on the array A = {2, 5, 3, 0, 2, 3, 0, 3}. Analyze its time, space complexity, and stability.",
      marks: 7,
      priority: "Very Important",
      origin: "Actual PYQ",
      examReference: "KCS503 2023-24 (Exact Array) & 2022-23 · 10 Marks (7M eq.)",
      relevantTopic: "Sorting in Linear Time — Counting Sort",
      whyImportant:
        "Directly matches the verified AKTU 2023-24 Section B question on Counting Sort with the exact input array.",
      introduction:
        "While comparison sorts face an Ω(n log n) lower bound, Counting Sort breaks this barrier by assuming input keys are small non-negative integers in the range 0 to k. Instead of comparing elements against each other, it uses key values directly as array indices.",
      definition:
        "Counting Sort is a stable, non-comparison-based linear-time sorting algorithm that determines, for each input element x, the exact number of elements less than or equal to x using a frequency-and-prefix-sum auxiliary array.",
      mainExplanation: [
        {
          heading: "1. Counting Sort Algorithm",
          paragraphs: [
            "Given input A[1..n] with values in [0..k], output B[1..n], and temporary count array C[0..k]:",
          ],
          codeBlock: {
            title: "COUNTING-SORT(A, B, k)",
            language: "text",
            code: `COUNTING-SORT(A, B, k)
1. let C[0..k] be a new array
2. for i = 0 to k
3.     C[i] = 0
4. for j = 1 to A.length          // Step 1: Frequency count
5.     C[A[j]] = C[A[j]] + 1
6. for i = 1 to k                 // Step 2: Cumulative prefix sum
7.     C[i] = C[i] + C[i - 1]
8. for j = A.length downto 1      // Step 3: Backward scan for stability
9.     B[C[A[j]]] = A[j]
10.    C[A[j]] = C[A[j]] - 1`,
          },
        },
        {
          heading: "2. Time Complexity, Space Complexity & Stability",
          paragraphs: [
            "• Time Complexity: Lines 2–3 take Θ(k), lines 4–5 take Θ(n), lines 6–7 take Θ(k), and lines 8–10 take Θ(n). Total Time = Θ(n + k). Whenever k = O(n), Counting Sort runs in linear Θ(n) time!",
            "• Space Complexity: Requires output array B[1..n] and auxiliary count array C[0..k] ⇒ Θ(n + k) extra space (not in-place).",
            "• Stability: Scanning A backwards from `A.length downto 1` places the rightmost duplicate at the highest available slot and decrements C[A[j]], guaranteeing that earlier duplicates land at lower indices — thus Counting Sort is strictly stable.",
          ],
        },
      ],
      importantPoints: [
        {
          title: "Why Stability Matters for Radix Sort",
          detail:
            "Counting Sort serves as the subroutine inside Radix Sort; if Counting Sort were not stable, multi-digit Radix Sort would fail.",
        },
        {
          title: "When Counting Sort Becomes Inefficient",
          detail:
            "If k >> n (e.g., sorting 10 numbers up to 10⁹), Θ(n + k) memory and time become impractical.",
        },
        {
          title: "Backward Scan Is Mandatory for Stability",
          detail:
            "Iterating `j = 1 to A.length` still produces a sorted array, but reverses equal keys and breaks stability.",
        },
      ],
      diagram: {
        id: "counting-sort-pipeline",
        title: "Counting Sort Step-by-Step Pipeline (A = [2, 5, 3, 0, 2, 3, 0, 3])",
        caption: "Shows frequency counts, prefix sums, and final sorted array B.",
      },
      example: {
        title: "AKTU 2023-24 PYQ Dry Run on A = [2, 5, 3, 0, 2, 3, 0, 3] (n = 8, k = 5)",
        steps: [
          "Initialize C[0..5] = [0, 0, 0, 0, 0, 0].",
          "Frequency Count: 0→2, 1→0, 2→2, 3→3, 4→0, 5→1 ⇒ C = [2, 0, 2, 3, 0, 1].",
          "Prefix Sum (C[i] = C[i] + C[i-1]): C[0]=2, C[1]=2, C[2]=4, C[3]=7, C[4]=7, C[5]=8 ⇒ C = [2, 2, 4, 7, 7, 8].",
          "Backward Placement into 1-indexed B[1..8]:",
          "  j=8 (A[8]=3): B[7]=3, C[3]=6   |   j=7 (A[7]=0): B[2]=0, C[0]=1",
          "  j=6 (A[6]=3): B[6]=3, C[3]=5   |   j=5 (A[5]=2): B[4]=2, C[2]=3",
          "  j=4 (A[4]=0): B[1]=0, C[0]=0   |   j=3 (A[3]=3): B[5]=3, C[3]=4",
          "  j=2 (A[2]=5): B[8]=5, C[5]=7   |   j=1 (A[1]=2): B[3]=2, C[2]=2",
          "All 8 positions filled cleanly in sorted non-decreasing order.",
        ],
        finalResult: "Sorted Output B = [0, 0, 2, 2, 3, 3, 3, 5].",
      },
      prosAndCons: {
        advantages: [
          "Runs in linear Θ(n) time when k = O(n), beating the Ω(n log n) comparison bound.",
          "Strictly stable and simple to implement.",
        ],
        disadvantages: [
          "Only works for discrete integer keys (or keys mappable to small integers).",
          "Requires Θ(n + k) auxiliary space; unusable when key range k is huge.",
        ],
      },
      applications: [
        "Core stable pass inside Radix Sort.",
        "Sorting small integer keys such as ages, exam marks (0–100), or ASCII character frequencies.",
      ],
      conclusion:
        "Counting Sort achieves Θ(n + k) linear-time sorting without comparisons by trading auxiliary memory C[0..k] for direct address indexing while preserving stability via backward placement.",
      hinglishExplanation: {
        overview:
          "Counting Sort AKTU 2022-23 aur 2023-24 dono me direct 10-mark (ab 7-mark) question aaya hai! Array `{2, 5, 3, 0, 2, 3, 0, 3}` exact 2023-24 ka question hai — iske 3 steps rat lo to poore 7 marks pakke samjho!",
        coreConcept: [
          {
            heading: "Counting Sort ke 3 Easy Steps",
            explanation:
              "Isme do numbers ko aapas me compare (`a < b`) nahi karte — seedhe counting se index nikalte hain:",
            bullets: [
              "Step 1 (Frequency Count C): 0 se max value `k` tak array C banao aur har number ki ginti likho (jaise 0 do baar, 3 teen baar).",
              "Step 2 (Prefix Sum C): `C[i] = C[i] + C[i-1]` karte jao — isse pata chalta hai ki `i` ki aakhri sorted position kahan hogi.",
              "Step 3 (Backward Placement B): Input `A` ko piche se (`n` se `1`) padho, `B[C[A[j]]] = A[j]` rakho, aur `C[A[j]]` ko 1 ghatate jao.",
            ],
          },
          {
            heading: "Piche se (downto 1) scan kyun karte hain?",
            explanation:
              "Yeh 2-mark me bhi pucha jata hai! Jab do duplicate values (jaise do `3`) aate hain, to piche wala `3` highest slot par jata hai aur count 1 ghat jata hai, isliye aage wala `3` usse pehle wale slot par baithta hai. Isse original order bana rehta hai — yaani Stability maintain hoti hai!",
            examTip:
              "Exam me B[1..8] ke har backward step (j=8 se j=1 tak) ko ek neat table me dikhao — zero marks katenge!",
          },
        ],
        workedExampleSummary:
          "A = [2, 5, 3, 0, 2, 3, 0, 3] ke liye C pehle [2,0,2,3,0,1] bana, prefix sum ke baad [2,2,4,7,7,8] bana, aur ulta scan karne par B = [0, 0, 2, 2, 3, 3, 3, 5] mil gaya.",
        examWritingStrategy: [
          "k (max value) aur n (size) sabse pehle mention karo.",
          "Time complexity Θ(n + k) aur Space complexity Θ(n + k) clearly likho, aur batao ki k = O(n) par hi yeh Θ(n) linear hota hai.",
        ],
      },
    },
    {
      id: "u1-radix-bucket-sort",
      question:
        "Explain Radix Sort and Bucket Sort for sorting in linear time. Write their algorithms, trace Radix Sort on {329, 457, 657, 839, 436, 720, 355}, and state the conditions required for O(n) runtime.",
      marks: 7,
      priority: "Important",
      origin: "Predicted",
      examReference: "Unit 1 Syllabus Topic · Sorting in Linear Time",
      relevantTopic: "Radix Sort & Bucket Sort",
      whyImportant:
        "Completes the 'Sorting in Linear Time' trilogy alongside Counting Sort; frequently tested in university exams.",
      introduction:
        "Counting Sort fails when the key range k is huge (e.g., 6-digit ZIP codes or 32-bit integers). Radix Sort overcomes huge ranges by sorting digit by digit, while Bucket Sort handles floating-point numbers spread uniformly over [0, 1).",
      definition:
        "Radix Sort sorts d-digit keys iteratively from the Least Significant Digit (LSD) to the Most Significant Digit (MSD) using a stable subroutine sort. Bucket Sort distributes n real numbers from [0, 1) into n equal-width buckets, sorts each bucket individually, and concatenates the buckets.",
      mainExplanation: [
        {
          heading: "1. Radix Sort Algorithm & Complexity",
          paragraphs: [
            "Crucially, Radix Sort processes digits from Least Significant Digit (digit 1) to Most Significant Digit (digit d). Because the inner sort (Counting Sort) is stable, ordering established on less significant digits is preserved whenever higher digits tie.",
            "Time Complexity: Each of d passes runs Counting Sort on digits in base k (e.g., k = 10 for decimal) taking Θ(n + k). Across d passes, T(n) = Θ(d(n + k)). When d is constant and k = O(n), runtime is linear Θ(n)!",
          ],
          codeBlock: {
            title: "RADIX-SORT & BUCKET-SORT Pseudocode",
            language: "text",
            code: `RADIX-SORT(A, d)
1. for i = 1 to d     // 1 = least significant digit, d = most significant
2.     use a stable sort (Counting Sort) to sort array A on digit i

BUCKET-SORT(A, n)
1. let B[0..n-1] be an array of empty linked lists (buckets)
2. for i = 1 to n
3.     insert A[i] into list B[floor(n * A[i])]
4. for i = 0 to n - 1
5.     sort list B[i] using Insertion Sort
6. concatenate B[0], B[1], ..., B[n-1] in order`,
          },
        },
        {
          heading: "2. Bucket Sort Analysis & Conditions",
          paragraphs: [
            "Assumption: Input elements are drawn independently from a uniform distribution over [0, 1). Under uniform distribution, each bucket receives an average of 1 element (constant size O(1)), so Insertion Sort across all buckets takes expected Θ(n) total time. Worst case occurs if all n numbers fall into one bucket, giving Θ(n²).",
          ],
        },
      ],
      importantPoints: [
        {
          title: "Why LSD-First Works (Not Naive MSD)",
          detail:
            "LSD-first works sequentially with zero recursion/bucket splitting ONLY because the digit sort is stable.",
        },
        {
          title: "Choosing Base r in Radix Sort",
          detail:
            "For b-bit integers, grouping r bits per digit gives d = ⌈b/r⌉ passes of size k = 2^r; setting r ≈ log₂ n minimizes total time to Θ((b / log n) · n).",
        },
        {
          title: "Bucket Sort Worst Case Prevention",
          detail:
            "If uniform distribution is violated, replacing Insertion Sort per bucket with Merge Sort caps worst case at O(n log n).",
        },
      ],
      diagram: {
        id: "radix-sort-passes",
        title: "Radix Sort 3-Pass Execution (Ones → Tens → Hundreds)",
        caption: "Standard CLRS / AKTU example showing digit-wise stable ordering.",
      },
      example: {
        title: "Radix Sort Dry Run on A = [329, 457, 657, 839, 436, 720, 355] (d = 3)",
        steps: [
          "Pass 1 (Ones / LSD digit): 72(0), 35(5), 43(6), 45(7), 65(7), 32(9), 83(9) → [720, 355, 436, 457, 657, 329, 839]. (Notice 457 stays before 657 and 329 before 839).",
          "Pass 2 (Tens digit): 7(2)0, 3(2)9, 4(3)6, 8(3)9, 3(5)5, 4(5)7, 6(5)7 → [720, 329, 436, 839, 355, 457, 657].",
          "Pass 3 (Hundreds / MSD digit): (3)29, (3)55, (4)36, (4)57, (6)57, (7)20, (8)39 → [329, 355, 436, 457, 657, 720, 839].",
        ],
        finalResult: "Sorted Output = [329, 355, 436, 457, 657, 720, 839].",
      },
      conclusion:
        "Radix Sort extends linear sorting to multi-digit integers and strings in Θ(d(n + k)) time, while Bucket Sort achieves Θ(n) expected time on uniformly distributed continuous values.",
      hinglishExplanation: {
        overview:
          "Counting Sort tab fail hota hai jab values bahut badi hon (jaise 1000 tak ke numbers). Tab Radix Sort aata hai! Aur jab decimals [0, 1) ke beech hon, tab Bucket Sort use hota hai.",
        coreConcept: [
          {
            heading: "Radix Sort me LSD se MSD kyun chalte hain?",
            explanation:
              "Isme pehle aakhri digit (Units place) par stable Counting Sort lagate hain, phir Tens par, phir Hundreds par. Kyunki Counting Sort stable hai, jab do numbers ki Hundreds digit same hoti hai (jaise 436 aur 457), to woh pichle pass me decide hua order (36 < 57) khote nahi! Agar d constant ho aur base k = 10 ho, to complexity Θ(d(n+k)) = Θ(n) aati hai.",
          },
          {
            heading: "Bucket Sort ka Uniform Distribution Rule",
            explanation:
              "0 se 1 ke beech uniformly phele hue numbers ko n buckets me daalo: index = floor(n × A[i]). Average me har bucket me ~1 element aata hai, jisse Insertion Sort O(1) me sort kar deta hai — total expected time Θ(n)! Par agar saare numbers galti se ek hi bucket me chale jayein to worst case Θ(n²) ho jata hai.",
            examTip:
              "Radix Sort trace karte waqt 4 columns (Input | Ones | Tens | Hundreds) side-by-side table banao aur sorted digit ko underline karo!",
          },
        ],
        workedExampleSummary:
          "[329, 457, 657, 839, 436, 720, 355] pehle ones digit se sort hokar 720 sabse upar aaya, phir tens se 720, 329 aage aaye, aur finally hundreds se poora array [329, 355, 436, 457, 657, 720, 839] sort ho gaya.",
        examWritingStrategy: [
          "Conditions for linear time zaroor highlight karo: Radix ke liye constant d & k=O(n); Bucket ke liye uniform distribution.",
          "Counting Sort ka stability role Radix Sort me explicitly mention karo.",
        ],
      },
    },
    {
      id: "u1-order-statistics-select",
      question:
        "What are Order Statistics? Explain how the i-th smallest element can be found in expected O(n) linear time using RANDOMIZED-SELECT, and outline the worst-case O(n) Median-of-Medians algorithm.",
      marks: 7,
      priority: "Additional",
      origin: "Predicted",
      examReference: "Official Unit 1 Syllabus Topic · Sorting and Order Statistics",
      relevantTopic: "Order Statistics",
      whyImportant:
        "Unit 1 syllabus explicitly states 'Sorting and Order Statistics'; this prepares the selection algorithms (beyond naive O(n log n) sorting) for complete syllabus readiness.",
      introduction:
        "Finding the minimum or maximum of n elements trivially takes n - 1 comparisons (or 3⌊n/2⌋ comparisons to find both simultaneously). Finding an arbitrary i-th smallest element (such as the median) via sorting takes O(n log n), but pruning one side of a partition yields linear O(n) selection.",
      definition:
        "The i-th order statistic of a set of n elements is the i-th smallest element. Selection algorithms compute this i-th order statistic without fully sorting the remaining elements.",
      mainExplanation: [
        {
          heading: "1. Simultaneous Min & Max in 3⌊n/2⌋ Comparisons",
          paragraphs: [
            "Rather than scanning twice (2n - 2 comparisons), process elements in pairs: compare the pair against each other (1 comparison), then compare the smaller with current min and the larger with current max (2 comparisons) — 3 comparisons per 2 elements!",
          ],
        },
        {
          heading: "2. RANDOMIZED-SELECT (Expected Θ(n) Time)",
          paragraphs: [
            "Uses RANDOMIZED-PARTITION just like Quick Sort, placing pivot at index q, which has rank k = q - p + 1 inside A[p..r]. Unlike Quick Sort, we recurse into ONLY ONE subarray:",
          ],
          codeBlock: {
            title: "RANDOMIZED-SELECT(A, p, r, i)",
            language: "text",
            code: `RANDOMIZED-SELECT(A, p, r, i)
1. if p == r then return A[p]
2. q = RANDOMIZED-PARTITION(A, p, r)
3. k = q - p + 1               // rank of pivot inside A[p..r]
4. if i == k
5.     return A[q]             // pivot IS the i-th smallest!
6. else if i < k
7.     return RANDOMIZED-SELECT(A, p, q - 1, i)
8. else
9.     return RANDOMIZED-SELECT(A, q + 1, r, i - k)`,
          },
        },
        {
          heading: "3. Why Runtime Drops from Θ(n log n) to Expected Θ(n)",
          paragraphs: [
            "Recursing on only one half produces T(n) ≤ T(n/2) + Θ(n) in the ideal split. By Master Theorem Case 3 (a = 1, b = 2, n^(log₂ 1) = n⁰ = 1 < n), T(n) = Θ(n)!",
            "Worst case of RANDOMIZED-SELECT is still Θ(n²) if pivots are consistently unlucky, which is solved deterministically by Blum-Floyd-Pratt-Rivest-Tarjan (Median-of-Medians): group elements into ⌈n/5⌉ groups of 5, find each group's median, recursively find the median of those medians as pivot, guaranteeing a 30%–70% split and recurrence T(n) ≤ T(⌈n/5⌉) + T(7n/10 + 6) + O(n) = O(n) worst case!",
          ],
        },
      ],
      importantPoints: [
        {
          title: "Single-Branch Recursion",
          detail:
            "Quick Sort recurses on BOTH sides (2T(n/2) + n → n log n), whereas Select recurses on ONE side (T(n/2) + n → n).",
        },
        {
          title: "Rank Adjustment (i - k)",
          detail:
            "When recursing into the right subarray A[q+1..r], we look for the (i - k)-th smallest element because k elements (A[p..q]) were discarded on the left.",
        },
      ],
      example: {
        title: "Tracing RANDOMIZED-SELECT for 3rd Smallest (i = 3) in [12, 3, 5, 7, 4, 19, 26]",
        steps: [
          "Suppose random pivot chosen is 7 (index q = 3 in 0-based after partition): [3, 5, 4, 7, 12, 19, 26].",
          "Rank of pivot 7 is k = 3 - 0 + 1 = 4.",
          "Since desired i = 3 < k = 4, discard right side [12, 19, 26] and recurse left on [3, 5, 4] for i = 3.",
          "Partition [3, 5, 4] with pivot 4 → [3, 4, 5], q = 1, k = 2. Since i = 3 > k = 2, recurse right on [5] for i - k = 1 → returns 5!",
        ],
        finalResult: "3rd Order Statistic = 5 (verified: sorted order is [3, 4, 5, 7, 12, 19, 26]).",
      },
      conclusion:
        "Order Statistics can be computed in expected O(n) time via RANDOMIZED-SELECT and guaranteed worst-case O(n) time using Median-of-Medians, proving selection is strictly asymptotically easier than full sorting.",
      hinglishExplanation: {
        overview:
          "Unit 1 syllabus ka naam hi 'Sorting and Order Statistics' hai. Agar exam me pooche ki bina sort kiye array ka median ya k-th smallest element O(n) me kaise nikalein, to RANDOMIZED-SELECT aur Median-of-Medians uska exact answer hai!",
        coreConcept: [
          {
            heading: "Quick Sort vs Quick Select ka Magic Farak",
            explanation:
              "Quick Sort me hum pivot ke LEFT aur RIGHT dono taraf recurse karte hain, isliye T(n) = 2T(n/2) + n = O(n log n) lagta hai. Par agar hume sirf i-th smallest element chahiye (jaise 3rd smallest), to pivot ki rank `k` check karo: agar i == k to pivot hi answer hai! Agar i < k to sirf left jao, warna right me `(i - k)`-th dhundho. Ek taraf jaane se equation T(n) = T(n/2) + n banti hai jo Master Theorem Case 3 se sidhe Θ(n) aati hai!",
          },
          {
            heading: "Median-of-Medians (Worst-Case O(n))",
            explanation:
              "Agar worst case bhi O(n) rakhna ho, to array ko 5-5 ke groups me baanto, har group ka median nikalo, aur un medians ka median pivot banao. Isse har step par kam se kam 30% elements discard pakka hote hain, jisse T(n) = T(n/5) + T(7n/10) + O(n) = O(n) worst-case milta hai.",
          },
        ],
        workedExampleSummary:
          "[12, 3, 5, 7, 4, 19, 26] me 3rd smallest dhundhne ke liye pivot 7 (rank 4) aaya; 3 < 4 hone se right side [12, 19, 26] bina sort kiye discard ho gaya aur left me seedhe 5 mil gaya.",
        examWritingStrategy: [
          "T(n) = T(n/2) + n ka Master Theorem Case 3 comparison dikhao.",
          "Right recursion me `i - k` kyun pass hota hai — yeh 1 line me zaroor samjhao.",
        ],
      },
    },
  ],
  shortQuestions: [
    {
      id: "u1-sq-counting-backward",
      question: "Why does Counting Sort iterate over the input array backwards (from n downto 1)?",
      marks: 2,
      origin: "Practice",
      englishAnswer:
        "Scanning from n down to 1 ensures that among duplicate keys, elements appearing later in the input are placed at higher indices in output B before C[A[j]] is decremented, preserving original relative order (stability), which is mandatory for Radix Sort.",
      hinglishExplanation:
        "Piche se scan karne se duplicate values me pehle aane wala element chhote index par aur baad wala bade index par baithta hai — isse Stability bani rehti hai jo Radix Sort ke liye zaroori hai.",
    },
    {
      id: "u1-sq-min-max-comparisons",
      question: "How many comparisons are needed to find both minimum and maximum of n elements simultaneously?",
      marks: 2,
      origin: "Practice",
      englishAnswer:
        "By comparing elements in pairs (1 comparison) and comparing the smaller with current min and larger with current max (2 comparisons), both min and max are found in at most 3⌊n/2⌋ comparisons instead of 2n - 2.",
      hinglishExplanation:
        "Pairs banakar compare karne se 2 elements ke liye sirf 3 comparisons lagte hain, toh total 3⌊n/2⌋ comparisons me dono min aur max mil jate hain.",
    },
  ],
};

