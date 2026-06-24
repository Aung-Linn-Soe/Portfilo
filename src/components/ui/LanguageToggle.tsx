'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Globe } from 'lucide-react';

type Props = { locale: string };

export default function LanguageToggle({ locale }: Props) {
  const router = useRouter();
  const pathname = usePathname();

  const toggle = () => {
    const next = locale === 'ja' ? 'en' : 'ja';
    const segments = pathname.split('/');
    segments[1] = next;
    router.push(segments.join('/'));
  };

  return (
    <button
      onClick={toggle}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-violet-100 dark:hover:bg-violet-900/30 transition-colors"
      aria-label="Toggle language"
    >
      <Globe size={15} />
      {locale === 'ja' ? 'EN' : 'JA'}
    </button>
  );
}
