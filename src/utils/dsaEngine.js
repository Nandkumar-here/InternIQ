/**
 * ============================================================
 *  dsaEngine.js — Pure DSA Logic (Zero React, Zero UI)
 * ============================================================
 *  Open this file when explaining algorithms to the panel.
 * ============================================================
 */

// ─────────────────────────────────────────────────────────────
// FUNCTION 1: buildInvertedIndex
// Time Complexity : O(N × M)  — N internships, M avg skills each
// Space Complexity: O(N × M)  — Every skill→ID pair stored in Map
// WHY: Enables O(1) lookup of "which jobs need React?"
// ─────────────────────────────────────────────────────────────
export function buildInvertedIndex(internships) {
  const index = new Map(); // HashMap: skill → Set of internship IDs

  for (const job of internships) {
    for (const skill of job.skills) {
      const key = skill.toLowerCase(); // Normalize for consistent lookup

      // If skill not in map, create a new Set bucket
      if (!index.has(key)) index.set(key, new Set());

      // Add this job's ID into the skill bucket — O(1) insert
      index.get(key).add(job.id);
    }
  }
  // e.g. { "react" → Set{1,3,9}, "python" → Set{3,8,11,12,18} }
  return index;
}

// ─────────────────────────────────────────────────────────────
// FUNCTION 2: calculateMatchScore  (Skill Coverage / Recall)
// Formula : |A ∩ B| / |B|  × 100   (B = required job skills)
//
// WHY NOT pure Jaccard (∩/∪)?
//   Jaccard penalises students for having EXTRA skills.
//   e.g. student has [React, TS, Node, Python, Go] and job needs
//   [React, TS] → Jaccard = 2/5 = 40%  ← unfair!
//   Coverage  = 2/2 = 100%             ← correct!
//
// Time Complexity : O(min(|A|, |B|)) — iterate the smaller set
// Space Complexity: O(|A ∩ B|)       — only the intersection set
// ─────────────────────────────────────────────────────────────
export function calculateMatchScore(studentSkillsSet, requiredSkillsSet) {
  if (studentSkillsSet.size === 0 || requiredSkillsSet.size === 0) return 0;

  // Step 1: Intersection — required skills the student HAS
  const intersection = new Set(
    [...requiredSkillsSet].filter(skill => studentSkillsSet.has(skill))
  );

  // Step 2: Coverage = how many required skills are covered?
  // denominator is |requiredSkillsSet|, NOT the union
  return Math.round((intersection.size / requiredSkillsSet.size) * 100);
}

// ─────────────────────────────────────────────────────────────
// FUNCTION 3: binarySearchInternships
// Pre-condition: `sortedList` MUST be sorted by company name A→Z
//                (mockData.js guarantees this)
// Time Complexity : O(log N) — halves search space each step
// Space Complexity: O(1)     — in-place pointer manipulation
// vs Linear Search : N=1000 → linear=1000 steps, binary=~10 steps
// ─────────────────────────────────────────────────────────────
export function binarySearchInternships(sortedList, keyword) {
  if (!keyword || keyword.trim() === '') return sortedList; // O(1) early exit

  const target = keyword.toLowerCase().trim();
  let left = 0;
  let right = sortedList.length - 1;
  let foundIndex = -1;

  // Step 1: Standard binary search to find ONE prefix match
  while (left <= right) {
    const mid = Math.floor((left + right) / 2); // Pivot
    const name  = sortedList[mid].company.toLowerCase();
    const role  = sortedList[mid].role.toLowerCase();

    if (name.startsWith(target) || role.startsWith(target)) {
      foundIndex = mid; // Found — now fan out to get all matches
      break;
    }
    name < target ? (left = mid + 1) : (right = mid - 1);
  }

  // Step 2: Fallback — substring match for non-prefix queries
  if (foundIndex === -1) {
    return sortedList.filter(job =>
      job.company.toLowerCase().includes(target) ||
      job.role.toLowerCase().includes(target)
    );
  }

  const results = [];

  // Step 3: Expand LEFT from foundIndex
  let i = foundIndex;
  while (i >= 0 && (
    sortedList[i].company.toLowerCase().startsWith(target) ||
    sortedList[i].role.toLowerCase().startsWith(target)
  )) { results.push(sortedList[i--]); }

  // Step 4: Expand RIGHT from foundIndex
  i = foundIndex + 1;
  while (i < sortedList.length && (
    sortedList[i].company.toLowerCase().startsWith(target) ||
    sortedList[i].role.toLowerCase().startsWith(target)
  )) { results.push(sortedList[i++]); }

  return results;
}
