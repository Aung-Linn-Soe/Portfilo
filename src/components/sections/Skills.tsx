'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { skills } from '@/data/skills';
import type { Skill } from '@/types';

const CATEGORIES = ['frontend', 'backend', 'database', 'devops', 'tools'] as const;

const LEVEL_LABELS = ['', 'Beginner', 'Basic', 'Intermediate', 'Advanced', 'Expert'];

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      className="group relative p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-violet-300 dark:hover:border-violet-700 hover:shadow-md hover:shadow-violet-500/10 transition-all hover:-translate-y-0.5"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="font-semibold text-slate-800 dark:text-slate-100 text-sm">
          {skill.name}
        </span>
        <span className="text-xs text-slate-400 dark:text-slate-500">
          {LEVEL_LABELS[skill.level]}
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${skill.color}`}
          initial={{ width: 0 }}
          animate={{ width: `${(skill.level / 5) * 100}%` }}
          transition={{ duration: 0.8, delay: index * 0.04 + 0.2, ease: 'easeOut' }}
        />
      </div>

      {/* Dots */}
      <div className="flex gap-1 mt-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors ${
              i < skill.level
                ? `${skill.color} opacity-80`
                : 'bg-slate-100 dark:bg-slate-800'
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const t = useTranslations('skills');
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('frontend');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const filtered = skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="section-padding bg-white dark:bg-slate-950">
      <div className="container-inner">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-bold tracking-widest uppercase text-pink-500">
            {t('section_label')}
          </span>
          <h2 className="mt-2 text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
            {t('title')}
          </h2>
          <p className="mt-3 text-slate-500 dark:text-slate-400">{t('subtitle')}</p>
          <div className="mt-4 flex justify-center">
            <span className="h-1 w-20 rounded-full bg-gradient-to-r from-pink-500 to-violet-500" />
          </div>
        </motion.div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow-md shadow-violet-500/20'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-violet-50 dark:hover:bg-violet-900/20 hover:text-violet-600 dark:hover:text-violet-400'
              }`}
            >
              {t(`categories.${cat}`)}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </div>

        {/* All skills summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 p-6 rounded-2xl bg-gradient-to-r from-violet-50 via-pink-50 to-blue-50 dark:from-violet-900/20 dark:via-pink-900/20 dark:to-blue-900/20 border border-violet-100 dark:border-violet-800/30"
        >
          <p className="text-center text-sm text-slate-500 dark:text-slate-400 mb-4 font-medium">
            All Technologies
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {skills.map((s) => (
              <span
                key={s.name}
                className={`px-3 py-1 rounded-full text-white text-xs font-semibold ${s.color}`}
              >
                {s.name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
