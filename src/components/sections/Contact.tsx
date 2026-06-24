'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, CheckCircle, AlertCircle, Mail } from 'lucide-react';
import type { ContactFormData } from '@/types';

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  message: z.string().min(1),
});

type Status = 'idle' | 'sending' | 'success' | 'error';

function InputField({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
        {label}
      </label>
      {children}
      {error && (
        <p className="text-xs text-red-500 flex items-center gap-1">
          <AlertCircle size={12} />
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const t = useTranslations('contact');
  const [status, setStatus] = useState<Status>('idle');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: ContactFormData) => {
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    }
  };

  const inputClass =
    'w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all';

  return (
    <section id="contact" className="section-padding bg-white dark:bg-slate-950">
      <div className="container-inner">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-bold tracking-widest uppercase text-amber-500">
            {t('section_label')}
          </span>
          <h2 className="mt-2 text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
            {t('title')}
          </h2>
          <p className="mt-3 text-slate-500 dark:text-slate-400">{t('subtitle')}</p>
          <div className="mt-4 flex justify-center">
            <span className="h-1 w-20 rounded-full bg-gradient-to-r from-amber-500 to-pink-500" />
          </div>
        </motion.div>

        <div className="max-w-xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-6 md:p-8 shadow-lg shadow-slate-200/50 dark:shadow-none"
          >
            {status === 'success' ? (
              <div className="py-10 flex flex-col items-center gap-4 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                  <CheckCircle size={32} className="text-emerald-500" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {t('success_title')}
                </h3>
                <p className="text-slate-500 dark:text-slate-400">{t('success_message')}</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-2 px-5 py-2 rounded-xl text-sm font-semibold text-violet-600 dark:text-violet-400 border-2 border-violet-200 dark:border-violet-800 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors"
                >
                  戻る / Back
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <InputField label={t('name_label')} error={errors.name?.message}>
                  <input
                    {...register('name')}
                    placeholder={t('name_placeholder')}
                    className={inputClass}
                  />
                </InputField>

                <InputField label={t('email_label')} error={errors.email?.message}>
                  <input
                    {...register('email')}
                    type="email"
                    placeholder={t('email_placeholder')}
                    className={inputClass}
                  />
                </InputField>

                <InputField label={t('message_label')} error={errors.message?.message}>
                  <textarea
                    {...register('message')}
                    rows={5}
                    placeholder={t('message_placeholder')}
                    className={`${inputClass} resize-none`}
                  />
                </InputField>

                {status === 'error' && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm">
                    <AlertCircle size={16} />
                    {t('error_message')}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-violet-600 to-pink-500 hover:from-violet-700 hover:to-pink-600 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Send size={16} />
                  {status === 'sending' ? t('sending') : t('submit')}
                </button>
              </form>
            )}
          </motion.div>

          {/* Email alternative */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 text-center"
          >
            <p className="text-sm text-slate-400 dark:text-slate-500 mb-2">{t('or_email')}</p>
            <a
              href="mailto:alynnsoe@gmail.com"
              className="inline-flex items-center gap-2 text-sm font-semibold text-violet-600 dark:text-violet-400 hover:underline"
            >
              <Mail size={14} />
              alynnsoe@gmail.com
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
