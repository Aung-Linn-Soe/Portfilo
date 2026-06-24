'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ArrowDown, ExternalLink } from 'lucide-react';
import { GithubIcon, TwitterIcon, LinkedinIcon } from '@/components/ui/icons';

const SOCIAL_LINKS = [
  { href: 'https://github.com/AungLynnSoe', Icon: GithubIcon, label: 'GitHub' },
  { href: 'https://twitter.com/your-username', Icon: TwitterIcon, label: 'Twitter' },
  { href: 'https://linkedin.com/in/your-username', Icon: LinkedinIcon, label: 'LinkedIn' },
];

const FLOATING_ORBS = [
  { size: 300, color: 'bg-violet-400', x: '-10%', y: '10%', delay: 0, duration: 8 },
  { size: 200, color: 'bg-pink-400', x: '70%', y: '-5%', delay: 1, duration: 10 },
  { size: 150, color: 'bg-blue-400', x: '80%', y: '60%', delay: 2, duration: 7 },
  { size: 100, color: 'bg-emerald-400', x: '20%', y: '80%', delay: 0.5, duration: 9 },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Hero() {
  const t = useTranslations('hero');

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToWorks = () => {
    document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-white dark:bg-slate-950"
    >
      {/* Background orbs */}
      {FLOATING_ORBS.map((orb, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full ${orb.color} opacity-20 dark:opacity-10 blur-3xl pointer-events-none`}
          style={{ width: orb.size, height: orb.size, left: orb.x, top: orb.y }}
          animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
          transition={{ duration: orb.duration, delay: orb.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 dark:opacity-10 pointer-events-none" />

      <div className="container-inner relative z-10 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="space-y-6"
          >
            {/* Greeting badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 text-sm font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500" />
                </span>
                Available for hire
              </span>
            </motion.div>

            {/* Name */}
            <motion.div variants={itemVariants} className="space-y-2">
              <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">
                {t('greeting')}
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-none">
                <span className="bg-gradient-to-r from-violet-600 via-pink-500 to-blue-500 bg-clip-text text-transparent bg-[length:200%] animate-gradient-x">
                  {t('name')}
                </span>
              </h1>
            </motion.div>

            {/* Role */}
            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-gradient-to-r from-violet-500 to-pink-500" />
                <span className="text-xl font-semibold text-slate-700 dark:text-slate-200">
                  {t('role')}
                </span>
              </div>
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed max-w-md"
              style={{ whiteSpace: 'pre-line' }}
            >
              {t('tagline')}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-violet-600 to-pink-500 hover:from-violet-700 hover:to-pink-600 shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <ExternalLink size={16} />
                {t('cta_primary')}
              </a>
              <button
                onClick={scrollToWorks}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-violet-600 dark:text-violet-400 border-2 border-violet-200 dark:border-violet-800 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                {t('cta_secondary')}
              </button>
            </motion.div>

            {/* Social links */}
            <motion.div variants={itemVariants} className="flex items-center gap-3 pt-2">
              {SOCIAL_LINKS.map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400 hover:border-violet-300 dark:hover:border-violet-700 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Decorative visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative w-80 h-80">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-violet-300 dark:border-violet-700 animate-spin-slow" />

              {/* Middle ring */}
              <div className="absolute inset-6 rounded-full border border-pink-300 dark:border-pink-800 animate-[spin_15s_linear_infinite_reverse]" />

              {/* Center card */}
              <div className="absolute inset-12 rounded-2xl bg-gradient-to-br from-violet-500 via-pink-500 to-blue-500 p-0.5 shadow-2xl shadow-violet-500/30">
                <div className="h-full rounded-2xl bg-white dark:bg-slate-950 flex items-center justify-center">
                  <span className="text-5xl select-none">👨‍💻</span>
                </div>
              </div>

              {/* Floating tags */}
              {[
                { label: 'TypeScript', top: '5%', left: '60%', color: 'bg-blue-500' },
                { label: 'React', top: '55%', left: '-5%', color: 'bg-cyan-500' },
                { label: 'Next.js', top: '85%', left: '50%', color: 'bg-slate-700' },
                { label: 'Node.js', top: '20%', left: '-10%', color: 'bg-green-600' },
              ].map(({ label, top, left, color }) => (
                <motion.div
                  key={label}
                  className={`absolute px-3 py-1 rounded-full text-white text-xs font-bold ${color} shadow-lg`}
                  style={{ top, left }}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  {label}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.button
          onClick={scrollToAbout}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400 hover:text-violet-500 transition-colors"
          aria-label="Scroll down"
        >
          <span className="text-xs font-medium">{t('scroll')}</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <ArrowDown size={16} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
