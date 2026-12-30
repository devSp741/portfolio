import { TopicStudyModule } from "../../../../types/study";

export const topic2GrowthRecurrences: TopicStudyModule = {
  id: "u1-growth-recurrences",
  order: 2,
  title: "Growth of Functions, Asymptotic Notations & Recurrence Relations",
  syllabusTag: "Growth of Functions (Asymptotic Bounds, Master Theorem & Recurrences)",
  estimatedMinutes: 50,
  priority: "Very Important",
  topicIntroduction: {
    english:
      "Growth of functions describes how running time or memory scales as input size n approaches infinity. Asymptotic notations (O, Ω, Θ, o, ω) provide formal bounds for iterative algorithms, while Recurrence Relations and the Master Theorem solve the runtime equations of recursive divide-and-conquer algorithms.",
    hinglish:
      "Unit 1 ka sabse scoring aur guaranteed exam topic yahi hai! Jab input size n bahut bada hota hai, tab algorithm ka runtime kis rate se badhta hai (Growth of Functions) — isko hum 5 Asymptotic Notations se likhte hain. Aur jab algorithm khud ko call kare (recursion), tab uski equation (Recurrence Relation) ko solve karne ke liye Substitution, Recursion Tree aur Master Theorem use hota hai.",
  },
  keyDefinitions: [
    {
      term: "Big-O Notation — O(g(n))",
      english:
        "Asymptotic Upper Bound: f(n) = O(g(n)) iff there exist positive constants c and n₀ such that 0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀.",
      hinglish:
        "Big-O worst-case / upper bound batata hai: f(n) ki value kisi threshold n₀ ke baad hamesha c·g(n) se kam ya barabar rahegi.",
    },
    {
      term: "Omega Notation — Ω(g(n))",
      english:
        "Asymptotic Lower Bound: f(n) = Ω(g(n)) iff there exist positive constants c and n₀ such that 0 ≤ c·g(n) ≤ f(n) for all n ≥ n₀.",
      hinglish:
        "Omega best-case / lower bound batata hai: n₀ ke baad f(n) kam se kam c·g(n) jitna time to lega hi lega.",
    },
    {
      term: "Theta Notation — Θ(g(n))",
      english:
        "Asymptotic Tight Bound: f(n) = Θ(g(n)) iff there exist positive constants c₁, c₂, and n₀ such that 0 ≤ c₁·g(n) ≤ f(n) ≤ c₂·g(n) for all n ≥ n₀.",
      hinglish:
        "Theta tight (exact asymptotic) bound hai: f(n) dono taraf se c₁·g(n) aur c₂·g(n) ke beech sandwich rehta hai.",
    },
    {
      term: "Recurrence Relation",
      english:
        "An equation or inequality that defines a function T(n) in terms of its value on smaller inputs (e.g. T(n) = 2T(n/2) + n), together with a base case T(1) = Θ(1).",
      hinglish:
        "Aisi mathematical equation jisme T(n) ko chhote inputs T(n/2) ya T(n-1) ke terms me likha jata hai — recursive algorithms ki complexity nikalne ke liye.",
    },
  ],
  diagrams: [
    {
      id: "asymptotic-bounds",
      title: "Graphical Representation of Big-O, Omega (Ω) and Theta (Θ)",
      caption:
        "Mandatory exam graphs showing crossover threshold n₀ and bounding constants c, c₁, c₂.",
    },
    {
      id: "master-theorem-flow",
      title: "Master Theorem Three-Case Decision Flowchart",
      caption:
        "Compare f(n) against watershed function n^(log_b a) to choose Case 1, Case 2, or Case 3.",
    },
  ],
  examAnswers: [
    {
      id: "u1-asymptotic-notations",
      question:
        "Define Big-O (O), Omega (Ω), Theta (Θ), Little-o (o), and Little-omega (ω) notations formally with diagrams. Prove asymptotic bounds for f(n) = 3n + 2 and rank standard growth functions.",
      marks: 7,
      priority: "Very Important",
      origin: "Actual PYQ",
      examReference: "BCS503 2024-25 Pattern · 7 Marks",
      relevantTopic: "Growth of Functions & Asymptotic Notations",
      whyImportant:
        "Directly matches AKTU BCS503 2024-25 Unit 1 questions (evaluating bounds for f(n) = 3n + 2 and ranking function growth rates).",
      introduction:
        "When comparing algorithms, exact step counts depend on machine-level constant factors. Asymptotic analysis focuses exclusively on the dominant growth term as input size n grows arbitrarily large, enabling clean classification of algorithm scalability.",
      definition:
        "Asymptotic notations are mathematical languages used to describe the limiting behavior of a function f(n) as n → ∞, expressing upper, lower, and tight bounds relative to a simpler reference function g(n).",
      mainExplanation: [
        {
          heading: "1. Standard Tight, Upper & Lower Bounds (O, Ω, Θ)",
          paragraphs: [
            "1) Big-O (Upper Bound): f(n) = O(g(n)) if ∃ positive constants c > 0 and n₀ ≥ 1 such that 0 ≤ f(n) ≤ c·g(n) ∀ n ≥ n₀.",
            "2) Big-Omega (Lower Bound): f(n) = Ω(g(n)) if ∃ positive constants c > 0 and n₀ ≥ 1 such that 0 ≤ c·g(n) ≤ f(n) ∀ n ≥ n₀.",
            "3) Big-Theta (Tight Bound): f(n) = Θ(g(n)) if ∃ positive constants c₁, c₂ > 0 and n₀ ≥ 1 such that c₁·g(n) ≤ f(n) ≤ c₂·g(n) ∀ n ≥ n₀. Equivalently, f(n) = Θ(g(n)) iff f(n) = O(g(n)) AND f(n) = Ω(g(n)).",
          ],
        },
        {
          heading: "2. Non-Tight / Strict Bounds (Little-o and Little-omega)",
          paragraphs: [
            "Unlike Big-O and Big-Omega, which allow equality of growth rates, Little-o and Little-omega denote strict asymptotic dominance:",
          ],
          bullets: [
            "Little-o o(g(n)): f(n) grows strictly slower than g(n). Formally, lim(n→∞) [f(n) / g(n)] = 0. Example: 2n = o(n²), whereas 2n² ≠ o(n²).",
            "Little-omega ω(g(n)): f(n) grows strictly faster than g(n). Formally, lim(n→∞) [f(n) / g(n)] = ∞. Example: n²/2 = ω(n).",
          ],
        },
        {
          heading: "3. Standard Hierarchy of Growth Rates (Slowest → Fastest)",
          paragraphs: [
            "For sufficiently large n, functions strictly obey the following ascending growth order:",
            "Θ(1) < Θ(log log n) < Θ(log n) < Θ(√n) < Θ(n) < Θ(n log n) < Θ(n²) < Θ(n³) < Θ(2ⁿ) < Θ(n!) < Θ(nⁿ)",
          ],
        },
      ],
      importantPoints: [
        {
          title: "Drop Lower-Order Terms & Leading Constants",
          detail:
            "For any polynomial a_k n^k + ... + a_0 (with a_k > 0), its tight bound is simply Θ(n^k).",
        },
        {
          title: "Logarithm Base Independence",
          detail:
            "Since log_a(n) = log_b(n) / log_b(a), all constant bases differ only by a constant factor; hence Θ(log₂ n) = Θ(ln n) = Θ(log₁₀ n).",
        },
        {
          title: "Analogy with Real Numbers",
          detail:
            "O is analogous to ≤, Ω to ≥, Θ to =, o to <, and ω to >.",
        },
      ],
      diagram: {
        id: "asymptotic-bounds",
        title: "Asymptotic Bound Curves: O(g(n)), Ω(g(n)), and Θ(g(n))",
        caption:
          "Each curve illustrates the threshold n₀ beyond which the inequality holds forever.",
      },
      example: {
        title: "Prove Upper, Lower & Tight Bounds for f(n) = 3n + 2 (AKTU BCS503 PYQ) + Growth Ranking",
        steps: [
          "Upper Bound (Big-O): For n ≥ 2, 3n + 2 ≤ 3n + n = 4n. Choosing c₂ = 4 and n₀ = 2 gives f(n) ≤ 4·n ∀ n ≥ 2 ⇒ f(n) = O(n).",
          "Lower Bound (Big-Omega): For all n ≥ 1, 3n + 2 ≥ 3n. Choosing c₁ = 3 and n₀ = 1 gives 3·n ≤ f(n) ∀ n ≥ 1 ⇒ f(n) = Ω(n).",
          "Tight Bound (Big-Theta): Combining both for n ≥ 2, 3n ≤ 3n + 2 ≤ 4n (c₁ = 3, c₂ = 4, n₀ = 2) ⇒ f(n) = Θ(n).",
          "Little-o check: lim(n→∞) (3n + 2)/n² = 0 ⇒ 3n + 2 = o(n²), but lim(n→∞) (3n + 2)/n = 3 ≠ 0 ⇒ 3n + 2 ≠ o(n).",
          "Ranking Sample Functions (Slowest to Fastest): log(log n) < log n < n < n log n < n² < 2ⁿ < n!.",
        ],
        finalResult: "f(n) = 3n + 2 satisfies O(n), Ω(n), and Θ(n) for n₀ = 2, c₁ = 3, c₂ = 4.",
      },
      conclusion:
        "Asymptotic notations establish a universal scale for classifying growth rates, enabling engineers to compare algorithms cleanly and verify tight runtime guarantees.",
      hinglishExplanation: {
        overview:
          "Asymptotic Notations AKTU ke sabse favorite questions me se ek hai. Exam me aapko formal inequality, uska graph, aur ek chhota function jaise f(n) = 3n + 2 dekar c aur n₀ nikalne ko bola jata hai.",
        coreConcept: [
          {
            heading: "Paanchon Notations ka Asaan Matlab",
            explanation:
              "Inhe math ke symbols se yaad rakho: Big-O matlab ≤ (zyada se zyada itna), Omega matlab ≥ (kam se kam itna), Theta matlab = (bilkul tight match), Little-o matlab < (strictly chhota, barabar nahi ho sakta), aur Little-omega matlab > (strictly bada).",
            bullets: [
              "Big-O: f(n) ≤ c·g(n) for n ≥ n₀ — worst case upper bound ke liye use hota hai.",
              "Omega (Ω): f(n) ≥ c·g(n) for n ≥ n₀ — lower bound ke liye.",
              "Theta (Θ): c₁·g(n) ≤ f(n) ≤ c₂·g(n) — jab upper aur lower bound dono same function ho.",
              "Little-o & Little-ω: Limit n→∞ f(n)/g(n) = 0 ho to o(g(n)), aur ∞ ho to ω(g(n)).",
            ],
          },
          {
            heading: "f(n) = 3n + 2 ka c aur n₀ kaise nikale?",
            explanation:
              "Bahut simple trick hai: har lower-order constant ko n se replace karo! 2 ≤ n likh sakte ho jab n ≥ 2 ho. Toh 3n + 2 ≤ 3n + n = 4n! Bas mil gaya c₂ = 4 aur n₀ = 2! Lower bound ke liye +2 hata do: 3n + 2 ≥ 3n hamesha true hai for n ≥ 1, so c₁ = 3. Dono milkar prove karte hain ki 3n + 2 = Θ(n) hai.",
            examTip:
              "Teeno graphs (Big-O, Omega, Theta) side-by-side draw karna mat bhulna, aur curves ko n₀ point par cross hote hue zaroor dikhana!",
          },
        ],
        workedExampleSummary:
          "3n + 2 ke liye c₁ = 3, c₂ = 4 aur n₀ = 2 par 3n ≤ 3n+2 ≤ 4n hold karta hai, isliye yeh Θ(n) hai. Growth ranking me sabse slow log(log n) aur sabse fast n! aata hai.",
        examWritingStrategy: [
          "Har notation ki formal math definition likho ('∃ c > 0, n₀ ≥ 1 such that...').",
          "Teeno bounding graphs clearly label karo (f(n), c·g(n), n₀).",
          "Ranking question aaye to ascending order (slowest → fastest) clear arrows (<) ke sath likho.",
        ],
      },
    },
    {
      id: "u1-master-recurrences",
      question:
        "State and explain the Master Theorem for solving recurrence relations. Solve the following AKTU PYQs using Master Theorem, Recursion Tree, and Iteration methods: (i) T(n) = 3T(n/4) + cn², (ii) T(n) = n + 2T(n/2), (iii) T(n) = T(n-1) + n⁴, (iv) T(n) = T(n/4) + T(n/2) + n².",
      marks: 7,
      priority: "Very Important",
      origin: "Actual PYQ",
      examReference: "KCS503 2021-22, 2022-23 & BCS503 2024-25",
      relevantTopic: "Recurrence Relations & Master Theorem",
      whyImportant:
        "Practically guaranteed Unit 1 numerical across AKTU sessions; covers all major recurrence-solving techniques in one complete exam guide.",
      introduction:
        "Divide-and-conquer algorithms break problems into recursive subproblems, producing recurrence equations rather than simple loops. To determine their asymptotic runtime, we solve these recurrences using four primary techniques: Substitution Method, Iteration (Expansion) Method, Recursion Tree Method, and the Master Theorem.",
      definition:
        "The Master Theorem provides a direct asymptotic solution for recurrences of the form T(n) = a·T(n/b) + f(n), where a ≥ 1 (number of subproblems), b > 1 (factor by which input shrinks), and f(n) is the cost of dividing and combining outside the recursive calls.",
      mainExplanation: [
        {
          heading: "1. The Three Cases of the Master Theorem",
          paragraphs: [
            "Compute the watershed function n^(log_b a) and compare it asymptotically against f(n):",
          ],
          bullets: [
            "Case 1 (Leaves Dominate): If f(n) = O(n^(log_b a - ε)) for some constant ε > 0 (i.e., f(n) is polynomially smaller than n^(log_b a)), then T(n) = Θ(n^(log_b a)).",
            "Case 2 (Equal Work at Every Level): If f(n) = Θ(n^(log_b a) · log^k n) for k ≥ 0 (most commonly k = 0, meaning f(n) = Θ(n^(log_b a))), then T(n) = Θ(n^(log_b a) · log^(k+1) n).",
            "Case 3 (Root Dominates): If f(n) = Ω(n^(log_b a + ε)) for some ε > 0 AND the regularity condition a·f(n/b) ≤ c·f(n) holds for some constant c < 1 and sufficiently large n, then T(n) = Θ(f(n)).",
          ],
        },
        {
          heading: "2. When Master Theorem Cannot Be Applied",
          paragraphs: [
            "Master Theorem does NOT apply when a < 1, b ≤ 1, when subproblem sizes differ (e.g., T(n/4) + T(n/2)), when recursion shrinks subtractively (e.g., T(n-1)), or when f(n) falls into a non-polynomial gap such as T(n) = 2T(n/2) + n/log n. In those cases, use Recursion Tree, Iteration, or Substitution.",
          ],
        },
        {
          heading: "3. Substitution & Iteration Overview",
          paragraphs: [
            "In the Substitution Method, we guess the bound (e.g. T(n) ≤ c·n log n) and prove it via mathematical induction. In the Iteration Method, we repeatedly expand T(·) on the right-hand side until reaching T(1) and sum the resulting series.",
          ],
        },
      ],
      importantPoints: [
        {
          title: "Polynomial Gap Requirement (ε > 0)",
          detail:
            "In Cases 1 and 3, f(n) must differ from n^(log_b a) by at least a factor of n^ε, not just log n.",
        },
        {
          title: "Regularity Condition Check in Case 3",
          detail:
            "Always explicitly write and verify a·f(n/b) ≤ c·f(n) for c < 1 in AKTU exams when applying Case 3.",
        },
        {
          title: "Unequal Subtrees Require Recursion Tree",
          detail:
            "Equations like T(n) = T(n/4) + T(n/2) + n² cannot use standard Master Theorem — draw the recursion tree and sum geometric series per level.",
        },
      ],
      diagram: {
        id: "master-theorem-flow",
        title: "Master Theorem Decision Flowchart",
        caption: "Step-by-step comparison between f(n) and n^(log_b a).",
      },
      example: {
        title: "Step-by-Step Solutions of 4 Verified AKTU PYQ Recurrences",
        steps: [
          "(i) T(n) = 3T(n/4) + cn² [KCS503 2021-22 — Recursion Tree / Master Check]: Level 0 cost = cn²; Level 1 has 3 nodes of size n/4 costing 3·c(n/4)² = (3/16)cn²; Level i costs (3/16)^i · cn². Since ratio r = 3/16 < 1 is a decreasing geometric series, total T(n) ≤ cn² / (1 - 3/16) = (16/13)cn² = Θ(n²). (Matches Master Case 3 since log₄3 ≈ 0.793 < 2 and 3(n/4)² = (3/16)n² ≤ c·n²).",
          "(ii) T(n) = n + 2T(n/2) with T(1) = 1 [KCS503 2021-22 — Iteration Method]: T(n) = n + 2[n/2 + 2T(n/4)] = 2n + 4T(n/4) = 3n + 8T(n/8) = ... = k·n + 2^k·T(n/2^k). Setting n/2^k = 1 gives k = log₂ n and 2^k = n. Thus T(n) = n·log₂ n + n·T(1) = n·log₂ n + n = Θ(n log n).",
          "(iii) T(n) = T(n-1) + n⁴ [KCS503 2022-23 — Expansion]: Expanding recursively: T(n) = T(1) + Σ(i=2 to n) i⁴. Since Σ i⁴ = Θ(n⁵), T(n) = Θ(n⁵).",
          "(iv) T(n) = T(n/4) + T(n/2) + n² [KCS503 2022-23 — Recursion Tree]: Root cost = n². Level 1 cost = (n/4)² + (n/2)² = (1/16 + 1/4)n² = (5/16)n². Level 2 cost = (5/16)² n². Since r = 5/16 < 1, geometric sum Σ(5/16)^i = 1 / (1 - 5/16) = 16/11. Since root already costs n², T(n) = Θ(n²).",
        ],
        finalResult:
          "(i) Θ(n²),  (ii) Θ(n log n),  (iii) Θ(n⁵),  (iv) Θ(n²).",
      },
      conclusion:
        "Mastering Master Theorem along with Recursion Tree and Iteration methods enables fast, rigorous time-complexity evaluation for virtually every recursive algorithm in DAA.",
      hinglishExplanation: {
        overview:
          "AKTU ke DAA paper me Master Theorem ya Recurrence Relation ka ek 7-mark question aana lagbhag pakka hota hai. Isme chaar tareeke aate hain, aur agar ek equation par Master Theorem na lage (jaise T(n/4)+T(n/2)+n² ya T(n-1)+n⁴), tab Recursion Tree ya Expansion method bachata hai.",
        coreConcept: [
          {
            heading: "Master Theorem ka 3-Step Formula",
            explanation:
              "Pehle equation ko T(n) = a·T(n/b) + f(n) se compare karke a, b aur f(n) likho. Phir n^(log_b a) nikalo. Ab f(n) aur n^(log_b a) ki takkar dekho:",
            bullets: [
              "Case 1: Agar n^(log_b a) bada jeeta (f(n) chhota hai by n^ε) → Answer = Θ(n^(log_b a)).",
              "Case 2: Agar dono barabar hain (ya sirf log^k n ka farak hai) → Answer = Θ(n^(log_b a) · log^(k+1) n).",
              "Case 3: Agar f(n) bada jeeta (aur regularity a·f(n/b) ≤ c·f(n) for c < 1 true hai) → Answer = Θ(f(n)).",
            ],
            examTip:
              "Case 3 likhte waqt regularity condition 'a·f(n/b) ≤ c·f(n)' paper me dikhana compulsory hota hai, warna full marks nahi milte!",
          },
          {
            heading: "2021-22 aur 2022-23 ke Real AKTU PYQs — Seedhe Steps",
            explanation:
              "Jab Master Theorem na lage (jaise unequal parts ya T(n-1)), tab Recursion Tree banao aur har level ka sum dekho:",
            bullets: [
              "(i) T(n) = 3T(n/4) + cn²: Har level par kaam 3/16 guna ghat raha hai (decreasing GP), isliye root cn² jeet gaya → Θ(n²).",
              "(ii) T(n) = 2T(n/2) + n: Har level par exact 'n' kaam ho raha hai aur total log₂ n levels hain → Θ(n log n).",
              "(iii) T(n) = T(n-1) + n⁴: Expand karne par 1⁴ + 2⁴ + ... + n⁴ banta hai, power 1 badhkar → Θ(n⁵).",
              "(iv) T(n) = T(n/4) + T(n/2) + n²: Level 1 par (n/4)² + (n/2)² = (5/16)n² aaya — ratio 5/16 < 1 hai, isliye root jeeta → Θ(n²).",
            ],
          },
        ],
        workedExampleSummary:
          "Charon AKTU PYQs me sirf GP ratio (r < 1 hai ya r = 1 ya r > 1) check karne se recursion tree turant solve ho jata hai: decreasing GP me root jeetta hai (Θ(f(n))), equal level me cost × height, aur T(n-1) + n^k me Θ(n^(k+1)).",
        examWritingStrategy: [
          "Agar question me method specified hai (jaise 'using recursion tree' ya 'using iteration method'), toh wahi method use karo!",
          "Master Theorem solve karte waqt a, b, f(n), aur log_b(a) clearly alag lines me likho.",
          "Recursion Tree questions me kam se kam 3 levels (Level 0, 1, 2) + level-wise sum column zaroor draw karo.",
        ],
      },
    },
  ],
  shortQuestions: [
    {
      id: "u1-sq-growth-order",
      question: "Arrange in ascending order of growth: n², log n, 2ⁿ, n log n, √n, n!.",
      marks: 2,
      origin: "Actual PYQ",
      examReference: "Common Section A PYQ",
      englishAnswer:
        "Ascending asymptotic growth order: log n < √n < n log n < n² < 2ⁿ < n!.",
      hinglishExplanation:
        "Sabse slow log n badhta hai, phir √n (n^0.5), phir n log n, phir n², phir exponential 2ⁿ, aur sabse fast factorial n! badhta hai.",
    },
    {
      id: "u1-sq-master-limitation",
      question: "Can Master Theorem solve T(n) = 2T(n/2) + n / log n? Why?",
      marks: 2,
      origin: "Practice",
      englishAnswer:
        "No. Here n^(log₂ 2) = n, and f(n) = n / log n is smaller than n, but NOT polynomially smaller (there is no constant ε > 0 such that n/log n = O(n^(1-ε))). Thus none of the three Master Theorem cases apply.",
      hinglishExplanation:
        "Nahi! Kyunki n/log n aur n ke beech sirf log n ka difference hai, polynomial difference n^ε nahi hai. Isliye Case 1 fail ho jata hai aur ise Recursion Tree se Θ(n log log n) nikala jata hai.",
    },
  ],
};

