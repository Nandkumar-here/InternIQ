# 🎯 InternIQ — Student Skill Matching & Internship System

> A high-performance internship recommendation engine built with React, powered by real DSA algorithms under the hood.

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4-38BFF8?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-EF008F?style=for-the-badge&logo=framer&logoColor=white)

---

## 📸 Preview

> Add your skills → internships instantly rerank in real-time using Skill Coverage scoring and Binary Search.

| Feature | Description |
|---|---|
| ✅ Animated skill pills | Add/remove with Enter key or × button |
| 🎯 Live match scoring | Ranks 21 internships the moment you type |
| 🔍 Binary search | O(log N) company/role search with 300ms debounce |
| 📊 Metrics sidebar | Real-time Big-O complexity display |

---

## 🧠 The DSA Core

This project is **not** just a UI — the matching engine uses real data structures and algorithms, all living in `src/utils/dsaEngine.js` (zero React, pure JS).

### 1. Inverted Index — `buildInvertedIndex()`
```
Time:  O(N × M)   N = internships, M = avg skills per job
Space: O(N × M)   HashMap: skill → Set of matching job IDs
```
Maps every skill to the set of jobs that need it — exactly how search engines index documents.

```js
// Result: { "react" → Set{1,2,9}, "python" → Set{3,8,11,18} }
const index = buildInvertedIndex(INTERNSHIPS);
```

### 2. Skill Coverage Score — `calculateMatchScore()`
```
Formula:  |student ∩ job| / |job|  × 100
Time:     O(min(|A|, |B|))
Space:    O(|A ∩ B|)
```
**Why not Jaccard?** Pure Jaccard (`∩/∪`) penalises students for having *extra* skills beyond what the job needs — that's unfair. Coverage only measures "what % of the job's requirements does this student satisfy?"

| Scenario | Jaccard | Coverage (ours) |
|---|---|---|
| Student has all 5 required skills | 100% | 100% |
| Student has all 5 + 3 extra | 62% ❌ | 100% ✅ |
| Student has 3 out of 5 required | 60% | 60% |

### 3. Binary Search — `binarySearchInternships()`
```
Pre-condition: INTERNSHIPS array sorted A→Z by company name (mockData.js)
Time:          O(log N) — halves the search space each step
Space:         O(1) — in-place pointer manipulation
```
For N=21 companies, binary search finds results in **≤ 5 comparisons** vs 21 for linear search.

```js
// Finds prefix matches using classic left/right pointer technique
let left = 0, right = arr.length - 1;
while (left <= right) {
  const mid = Math.floor((left + right) / 2); // pivot
  ...
}
```

---

## ⚙️ Project Structure

```
src/
├── utils/
│   └── dsaEngine.js          ← 🧠 Pure DSA logic. No React. Open this for algorithm explanations.
├── data/
│   └── mockData.js           ← 📦 21 internships, pre-sorted A→Z (required for binary search)
├── hooks/
│   └── useInternshipEngine.js← 🔗 Custom hook: bridges DSA ↔ UI. Handles debounce + useMemo.
├── components/
│   ├── SkillInput.jsx        ← 🏷️ Animated pill tag input (Framer Motion)
│   ├── InternshipCard.jsx    ← 🃏 Match card with SVG score dial + tri-color badges
│   └── MetricsPanel.jsx      ← 📊 Live Big-O complexity sidebar
├── App.jsx                   ← 🖼️ Main layout — composing everything together
├── main.jsx                  ← Entry point
└── index.css                 ← Tailwind v4 + custom animations
```

**Strict separation of concerns:**
- Questions about algorithms → open `dsaEngine.js`
- Questions about state management → open `useInternshipEngine.js`
- Questions about UI → open `components/`

---

## 🔄 Data Flow

```
User types skill
      │
      ▼
useInternshipEngine (hook)
      │
      ├─── Phase 1: binarySearchInternships()  → O(log N) filter
      │
      └─── Phase 2: calculateMatchScore()      → O(N×K) scoring
                        │
                        └─── .filter(score > 0) → hide zero matches
                                  │
                                  └─── .sort() → O(N log N) ranking
                                            │
                                            ▼
                                     InternshipCard[]
```

The hook uses `useMemo` to ensure the expensive O(N log N) sort **only re-runs when student skills or search query actually change.**

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- npm v9+

### Installation

```bash
# Clone the repo
git clone https://github.com/Nandkumar-here/InternIQ.git
cd InternIQ

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Build for Production

```bash
npm run build
```

---

## 🎨 Tech Stack

| Tool | Purpose |
|---|---|
| **React 18** | UI framework with hooks (`useState`, `useMemo`, `useCallback`, `useEffect`) |
| **Vite 5** | Lightning-fast dev server and bundler |
| **Tailwind CSS v4** | Utility-first styling via `@tailwindcss/vite` plugin |
| **Framer Motion** | Smooth layout animations, pill enter/exit transitions |
| **Lucide React** | Clean icon set (MapPin, X, CheckCircle2, etc.) |

---

## 📊 Algorithm Complexity Summary

| Operation | Algorithm | Time | Space |
|---|---|---|---|
| Add/remove skill | Hash Set | O(1) | O(1) |
| Build search index | Inverted Index | O(N×M) | O(N×M) |
| Company/role search | Binary Search | O(log N) | O(1) |
| Score each job | Set Intersection | O(N×K) | O(K) |
| Rank all results | Comparison Sort | O(N log N) | O(N) |

---

## 👨‍💻 Author

**Nandkumar** — [@Nandkumar-here](https://github.com/Nandkumar-here)

---

*Built as a DSA project demonstrating real algorithm usage in a production-style React application.*
