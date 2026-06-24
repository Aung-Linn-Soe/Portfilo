import { useTranslations } from 'next-intl';
import { GithubIcon, TwitterIcon, LinkedinIcon } from '@/components/ui/icons';

export default function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 py-10">
      <div className="container-inner flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} Aung Linn Soe — {t('rights')}
        </p>

        <div className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
          <span>{t('built_with')}</span>
          <span className="mx-1 text-violet-500">♥</span>
        </div>

        <div className="flex items-center gap-3">
          {[
            { href: 'https://github.com/AungLynnSoe', Icon: GithubIcon, label: 'GitHub' },
            { href: 'https://twitter.com/your-username', Icon: TwitterIcon, label: 'Twitter' },
            { href: 'https://linkedin.com/in/your-username', Icon: LinkedinIcon, label: 'LinkedIn' },
          ].map(({ href, Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-500 hover:text-violet-600 dark:hover:text-violet-400 hover:bg-violet-100 dark:hover:bg-violet-900/30 transition-colors"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
