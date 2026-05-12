/**
 * ============================================================
 *  InternshipCard.jsx — Animated Match Result Card
 * ============================================================
 *  Tri-color badges: Emerald ≥70% | Amber 40-69% | Rose <40%
 *  Framer Motion layout animations for smooth re-ranking.
 * ============================================================
 */
import { motion } from 'framer-motion';
import { MapPin, DollarSign, CheckCircle2, Circle } from 'lucide-react';

const CIRCUMFERENCE = 2 * Math.PI * 18; // r=18 → ~113.1

function getBadge(score) {
  if (score >= 70) return { color: 'text-emerald-400', border: 'border-emerald-500/40', bg: 'bg-emerald-500/10', glow: 'shadow-[0_0_20px_rgba(16,185,129,0.15)]', stroke: '#10b981', label: 'Strong Match' };
  if (score >= 40) return { color: 'text-amber-400',   border: 'border-amber-500/40',   bg: 'bg-amber-500/10',   glow: 'shadow-[0_0_20px_rgba(245,158,11,0.15)]',  stroke: '#f59e0b', label: 'Partial Match' };
  return             { color: 'text-rose-400',   border: 'border-rose-500/40',   bg: 'bg-rose-500/10',   glow: 'shadow-[0_0_20px_rgba(244,63,94,0.15)]',   stroke: '#f43f5e', label: 'Low Match' };
}

export default function InternshipCard({ job, index }) {
  const { company, role, score, matchedSkills, missingSkills, location, stipend, type } = job;
  const badge = getBadge(score);
  const dashOffset = CIRCUMFERENCE - (score / 100) * CIRCUMFERENCE;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, y: -8 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3, transition: { duration: 0.18 } }}
      className={`relative rounded-2xl p-5 border border-slate-700/50 bg-slate-900/50 backdrop-blur-xl hover:border-slate-600/60 transition-colors duration-300 ${badge.glow} group`}
    >
      {/* Rank badge */}
      <span className="absolute top-4 left-4 w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs text-slate-500 font-bold">
        {index + 1}
      </span>

      <div className="flex items-start gap-4 pl-8">
        {/* ── Left: Info ── */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex flex-wrap items-center gap-2 mb-0.5">
            <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors truncate">
              {company}
            </h3>
            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border flex-shrink-0 ${type === 'Summer' ? 'bg-blue-500/10 border-blue-500/30 text-blue-400' : 'bg-violet-500/10 border-violet-500/30 text-violet-400'}`}>
              {type}
            </span>
          </div>
          <p className="text-slate-300 text-sm font-medium mb-2">{role}</p>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-3">
            <span className="flex items-center gap-1"><MapPin size={11} /> {location}</span>
            <span className="flex items-center gap-1 text-emerald-500 font-semibold"><DollarSign size={11} />{stipend}</span>
          </div>

          {/* Skill pills */}
          <div className="flex flex-wrap gap-1.5">
            {matchedSkills.map(skill => (
              <span key={skill} className="flex items-center gap-1 px-2 py-0.5 text-xs rounded-md font-medium bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <CheckCircle2 size={10} /> {skill}
              </span>
            ))}
            {missingSkills.map(skill => (
              <span key={skill} className="flex items-center gap-1 px-2 py-0.5 text-xs rounded-md font-medium bg-slate-800/60 border border-slate-700/50 text-slate-500">
                <Circle size={10} /> {skill}
              </span>
            ))}
          </div>
        </div>

        {/* ── Right: Circular score dial ── */}
        <div className="flex-shrink-0 flex flex-col items-center gap-1">
          <div className="relative w-14 h-14">
            <svg viewBox="0 0 40 40" className="w-full h-full -rotate-90">
              <circle cx="20" cy="20" r="18" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3.5" />
              <circle
                cx="20" cy="20" r="18" fill="none"
                stroke={badge.stroke} strokeWidth="3.5" strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={dashOffset}
                style={{ transition: 'stroke-dashoffset 0.9s cubic-bezier(0.22,1,0.36,1)' }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`text-xs font-black ${badge.color}`}>{score}%</span>
            </div>
          </div>
          <span className={`text-xs font-semibold ${badge.color}`}>{badge.label}</span>
        </div>
      </div>
    </motion.div>
  );
}
