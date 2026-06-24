'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useTranslations } from 'next-intl';
import { Download, CheckCircle2 } from 'lucide-react';

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center p-5 rounded-2xl bg-gradient-to-br from-violet-50 to-pink-50 dark:from-violet-900/20 dark:to-pink-900/20 border border-violet-100 dark:border-violet-800/30">
      <p className="text-3xl font-black bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">
        {value}
      </p>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{label}</p>
    </div>
  );
}

export default function About() {
  const t = useTranslations('about');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const strengths = t.raw('strengths') as string[];

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="about" className="section-padding bg-slate-50 dark:bg-slate-900/50">
      <div className="container-inner">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest uppercase text-violet-500 dark:text-violet-400">
            {t('section_label')}
          </span>
          <h2 className="mt-2 text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
            {t('title')}
          </h2>
          <div className="mt-4 flex justify-center">
            <span className="h-1 w-20 rounded-full bg-gradient-to-r from-violet-500 to-pink-500" />
          </div>
        </div>

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          transition={{ staggerChildren: 0.15 }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left: Avatar & Stats */}
          <motion.div variants={cardVariants} className="space-y-8">
            {/* Avatar */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative">
                <div className="w-48 h-48 rounded-3xl bg-gradient-to-br from-violet-500 via-pink-500 to-blue-500 p-1 shadow-2xl shadow-violet-500/30">
                  <div className="w-full h-full rounded-3xl bg-gradient-to-br from-violet-100 to-pink-100 dark:from-violet-900 dark:to-pink-900 flex items-center justify-center">
                    <span className="text-7xl">👨‍💻</span>
                  </div>
                </div>
                {/* Badge */}
                <div className="absolute -bottom-3 -right-3 px-3 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-full shadow-lg">
                  <span className="text-sm font-bold text-violet-600 dark:text-violet-400">
                    Full Stack
                  </span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              <StatCard value={t('experience_value')} label={t('experience_label')} />
              <StatCard value={t('projects_value')} label={t('projects_label')} />
              <StatCard value={t('coffee_value')} label={t('coffee_label')} />
            </div>
          </motion.div>

          {/* Right: Text */}
          <motion.div variants={cardVariants} className="space-y-6">
            <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
              {t('bio')}
            </p>

            {/* Strengths */}
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-4">
                {t('strengths_title')}
              </h3>
              <ul className="space-y-3">
                {strengths.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className="text-emerald-500 mt-0.5 shrink-0"
                    />
                    <span className="text-slate-600 dark:text-slate-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Download resume */}
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm border-2 border-violet-200 dark:border-violet-800 text-violet-600 dark:text-violet-400 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-all hover:-translate-y-0.5"
            >
              <Download size={16} />
              {t('download_resume')}
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
