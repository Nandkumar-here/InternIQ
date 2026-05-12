/**
 * ============================================================
 *  useInternshipEngine.js — Custom React Hook
 * ============================================================
 *  Bridges pure DSA logic ↔ UI components.
 *  Manages skill Set state, debouncing, and memoized ranking.
 * ============================================================
 */
import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { INTERNSHIPS } from '../data/mockData.js';
import {
  buildInvertedIndex,
  calculateMatchScore,
  binarySearchInternships,
} from '../utils/dsaEngine.js';

// Build the inverted index ONCE at module load — O(N×M) paid upfront
const INVERTED_INDEX = buildInvertedIndex(INTERNSHIPS);

export function useInternshipEngine() {
  // Student's skills stored as a JS Set → O(1) add / delete / has
  const [studentSkills, setStudentSkills] = useState(
    new Set(['React', 'TypeScript', 'Node.js'])
  );

  const [rawQuery, setRawQuery] = useState('');         // Live input value
  const [debouncedQuery, setDebouncedQuery] = useState(''); // Throttled value
  const [metrics, setMetrics] = useState({
    indexSize: INVERTED_INDEX.size,
    lastSearchTime: 0,
    lastRankTime: 0,
  });

  // ── DEBOUNCE: wait 300ms after last keystroke before searching ──
  const timer = useRef(null);
  useEffect(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setDebouncedQuery(rawQuery), 300);
    return () => clearTimeout(timer.current);
  }, [rawQuery]);

  // ── PHASE 1: Binary Search — O(log N) — only re-runs on query change ──
  const searchResults = useMemo(() => {
    const t0 = performance.now();
    const res = binarySearchInternships(INTERNSHIPS, debouncedQuery);
    setMetrics(p => ({ ...p, lastSearchTime: +(performance.now() - t0).toFixed(2) }));
    return res;
  }, [debouncedQuery]);

  // ── PHASE 2: Coverage Ranking — O(N×K) + O(N log N) sort ──
  // Score = what % of the JOB’S skills the student covers.
  // Extra student skills don’t penalise the score.
  const rankedResults = useMemo(() => {
    const t0 = performance.now();
    const studentSet = new Set([...studentSkills].map(s => s.toLowerCase()));

    const scored = searchResults
      .map(job => {
        const jobSet = new Set(job.skills.map(s => s.toLowerCase()));
        const score  = calculateMatchScore(studentSet, jobSet);
        return {
          ...job,
          score,
          matchedSkills: job.skills.filter(s => studentSet.has(s.toLowerCase())),
          missingSkills: job.skills.filter(s => !studentSet.has(s.toLowerCase())),
        };
      })
      .filter(job => job.score > 0); // Hide 0% — no relevant match at all

    scored.sort((a, b) => b.score - a.score); // O(N log N)
    setMetrics(p => ({ ...p, lastRankTime: +(performance.now() - t0).toFixed(2) }));
    return scored;
  }, [studentSkills, searchResults]);

  // ── Skill Set mutations — useCallback avoids child re-renders ──
  const addSkill = useCallback((skill) => {
    const t = skill.trim();
    if (!t) return;
    setStudentSkills(prev => new Set([...prev, t])); // O(1) Set insert
  }, []);

  const removeSkill = useCallback((skill) => {
    setStudentSkills(prev => {
      const next = new Set(prev);
      next.delete(skill); // O(1) Set delete
      return next;
    });
  }, []);

  return { studentSkills, addSkill, removeSkill, rawQuery, setRawQuery, rankedResults, metrics };
}
