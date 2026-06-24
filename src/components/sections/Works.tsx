'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ExternalLink, Star, GitFork } from 'lucide-react';
import { GithubIcon } from '@/components/ui/icons';
import type { GitHubRepo } from '@/types';
import { getLanguageColor } from '@/lib/github';

type Props = { initialRepos: GitHubRepo[] };

function RepoCard({ repo, index, t }: { repo: GitHubRepo; index: number; t: ReturnType<typeof useTranslations> }) {
  const langColor = getLanguageColor(repo.language);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className="group relative flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-violet-300 dark:hover:border-violet-700 shadow-sm hover:shadow-lg hover:shadow-violet-500/10 transition-all hover:-translate-y-1 overflow-hidden"
    >
      {/* Top accent line */}
      <div className="h-1 w-full bg-gradient-to-r from-violet-500 via-pink-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="flex flex-col flex-1 p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <GithubIcon size={16} className="text-slate-400 shrink-0" />
            <h3 className="font-bold text-slate-900 dark:text-white text-sm truncate">
              {repo.name}
            </h3>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {repo.homepage && (
              <a
                href={repo.homepage}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('demo_link')}
                className="p-1.5 rounded-lg text-slate-400 hover:text-pink-500 hover:bg-pink-50 dark:hover:bg-pink-900/20 transition-colors"
              >
                <ExternalLink size={14} />
              </a>
            )}
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('github_link')}
              className="p-1.5 rounded-lg text-slate-400 hover:text-violet-600 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors"
            >
              <GithubIcon size={14} />
            </a>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed flex-1 mb-4 line-clamp-2">
          {repo.description ?? t('no_description')}
        </p>

        {/* Topics */}
        {repo.topics && repo.topics.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {repo.topics.slice(0, 4).map((topic) => (
              <span
                key={topic}
                className="px-2 py-0.5 rounded-full bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 text-xs font-medium"
              >
                {topic}
              </span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
          {/* Language */}
          <div className="flex items-center gap-1.5">
            {repo.language && (
              <>
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: langColor }}
                />
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {repo.language}
                </span>
              </>
            )}
          </div>

          {/* Stats */}
          <div className="flex items-center gap-3 text-slate-400">
            <span className="flex items-center gap-1 text-xs">
              <Star size={12} className="text-amber-400" />
              {repo.stargazers_count}
            </span>
            <span className="flex items-center gap-1 text-xs">
              <GitFork size={12} />
              {repo.forks_count}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Works({ initialRepos }: Props) {
  const t = useTranslations('works');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="works" className="section-padding bg-slate-50 dark:bg-slate-900/50">
      <div className="container-inner">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-bold tracking-widest uppercase text-emerald-500">
            {t('section_label')}
          </span>
          <h2 className="mt-2 text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
            {t('title')}
          </h2>
          <p className="mt-3 text-slate-500 dark:text-slate-400">{t('subtitle')}</p>
          <div className="mt-4 flex justify-center">
            <span className="h-1 w-20 rounded-full bg-gradient-to-r from-emerald-500 to-blue-500" />
          </div>
        </motion.div>

        {initialRepos.length === 0 ? (
          <div className="text-center py-16 text-slate-400">{t('error')}</div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {initialRepos.map((repo, i) => (
              <RepoCard key={repo.id} repo={repo} index={i} t={t} />
            ))}
          </div>
        )}

        {/* GitHub link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 text-center"
        >
          <a
            href={`https://github.com/${process.env.NEXT_PUBLIC_GITHUB_USERNAME ?? 'your-username'}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-violet-300 dark:hover:border-violet-700 hover:text-violet-600 dark:hover:text-violet-400 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-all"
          >
            <GithubIcon size={16} />
            {t('github_link')}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
