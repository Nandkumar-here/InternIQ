/**
 * ============================================================
 *  SkillInput.jsx — Animated Skill Tag Input
 * ============================================================
 */
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus } from 'lucide-react';

export default function SkillInput({ skills, onAdd, onRemove }) {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);
  const [shake, setShake] = useState(false);

  const submit = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    // O(N) duplicate check — acceptable for small skill sets
    const dup = [...skills].some(s => s.toLowerCase() === trimmed.toLowerCase());
    if (dup) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }
    onAdd(trimmed);
    setValue('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      submit();
    }
    // Backspace on empty input → remove the LAST skill in the Set
    // (JS Sets preserve insertion order, so .at(-1) = most recently added)
    if (e.key === 'Backspace' && value === '' && skills.size > 0) {
      onRemove([...skills].at(-1));
    }
  };

  return (
    <div>
      <label className="block text-xs font-bold text-indigo-400 uppercase tracking-widest mb-3">
        Your Skills
      </label>

      <div
        className={`
          min-h-14 flex flex-wrap gap-2 items-center p-3 rounded-2xl border
          transition-all duration-300 cursor-text
          ${shake ? 'shake-anim' : ''}
          ${focused
            ? 'border-indigo-500 shadow-[0_0_24px_rgba(99,102,241,0.25)] bg-slate-950/80'
            : 'border-slate-700/60 bg-slate-900/40'}
        `}
        onClick={() => document.getElementById('skill-input').focus()}
      >
        <AnimatePresence>
          {[...skills].map(skill => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, scale: 0.6, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, x: -8 }}
              transition={{ type: 'spring', stiffness: 450, damping: 22 }}
              className="flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-full
                         text-sm font-medium bg-indigo-500/20 border border-indigo-500/40
                         text-indigo-200 group/pill"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
              {skill}
              {/* X button — always visible, not just on hover */}
              <button
                type="button"
                onMouseDown={e => {
                  e.preventDefault();   // prevent input blur before click fires
                  e.stopPropagation();
                  onRemove(skill);
                }}
                className="
                  ml-0.5 w-5 h-5 flex-shrink-0 flex items-center justify-center rounded-full
                  bg-indigo-500/30 hover:bg-rose-500 text-indigo-300 hover:text-white
                  transition-all duration-150
                "
                aria-label={`Remove ${skill}`}
              >
                <X size={10} strokeWidth={3} />
              </button>
            </motion.span>
          ))}
        </AnimatePresence>

        <input
          id="skill-input"
          type="text"
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={skills.size === 0 ? 'Type a skill & press Enter…' : 'Add more…'}
          className="flex-1 min-w-28 bg-transparent outline-none text-sm text-white
                     placeholder-slate-500 caret-indigo-400"
        />

        {value && (
          <button
            type="button"
            onMouseDown={e => { e.preventDefault(); submit(); }}
            className="p-1 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/40
                       text-indigo-300 transition-colors"
          >
            <Plus size={14} />
          </button>
        )}
      </div>

      <p className="mt-2 text-xs text-slate-600">
        Press{' '}
        <kbd className="px-1.5 py-0.5 bg-slate-800 rounded text-slate-400 border border-slate-700">
          Enter
        </kbd>
        {' '}to add ·{' '}
        <kbd className="px-1.5 py-0.5 bg-slate-800 rounded text-slate-400 border border-slate-700">
          ⌫
        </kbd>
        {' '}on empty input removes last · click{' '}
        <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-slate-700 text-slate-400 text-xs">×</span>
        {' '}to remove any skill
      </p>
    </div>
  );
}
