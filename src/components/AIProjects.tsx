'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { aiProjectsData } from '@/data/aiProjects';
import { AIProject } from '@/types/project';
import { useLanguage } from './LanguageProvider';
import { LuBot, LuMinus, LuPlus, LuWorkflow } from 'react-icons/lu';

const HIGHLIGHT_TOOLS = ['ai agent', 'chatgpt', 'nestjs', 'supabase', 'whatsapp'];

/* ─── Single project card ──────────────────────────────────────────────── */
const AIProjectCard: React.FC<{
  project: AIProject;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}> = ({ project, index, isExpanded, onToggle }) => {
  const { language, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const itemTrans =
    t.aiProjects.items[project.id as keyof typeof t.aiProjects.items];

  const sector = itemTrans?.sector ?? project.sector;
  const title = itemTrans?.title ?? project.title;
  const problem = itemTrans?.problem ?? project.problem;
  const solution = itemTrans?.solution ?? project.solution;
  const roleHighlights = itemTrans?.roleHighlights ?? project.roleHighlights;

  const visibleTools = project.n8nTools.slice(0, 4);
  const remainingToolsCount = project.n8nTools.length - visibleTools.length;

  const buttonId = `ai-project-toggle-${project.id}`;
  const panelId = `ai-project-panel-${project.id}`;

  return (
    <motion.article
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, ease: 'easeOut', delay: index * 0.08 }}
      className='flex flex-col bg-(--bg-card) rounded-2xl border border-(--border-color) hover:border-(--accent)/70 transition-colors duration-200 shadow-sm hover:shadow-md overflow-hidden'
    >
      {/* Top stripe accent */}
      <div className='h-1 w-full bg-linear-to-r from-(--accent) to-(--accent)/40' />

      <div className='p-6 flex flex-col gap-4 flex-1 justify-between'>
        <div className='space-y-4'>
          {/* Header row */}
          <div>
            <span className='inline-flex items-center gap-1.5 text-xs font-semibold text-(--accent) uppercase tracking-wider mb-1.5'>
              <LuBot className='w-3.5 h-3.5' aria-hidden='true' />
              {sector}
            </span>
            <h3 className='text-lg font-bold text-(--text-primary) leading-snug text-balance'>
              {title}
            </h3>
          </div>

          {/* Problem → Solution */}
          <div className='space-y-3'>
            <div className='rounded-xl bg-(--bg-main) border border-(--border-color) p-4'>
              <p className='text-xs font-semibold text-(--text-muted) uppercase tracking-wider mb-1.5'>
                {t.aiProjects.clientProblem}
              </p>
              <p className='text-sm text-(--text-muted) leading-relaxed text-pretty'>
                {problem}
              </p>
            </div>
            <div className='rounded-xl bg-(--accent-light) border border-(--border-color) p-4'>
              <p className='text-xs font-semibold text-(--accent) uppercase tracking-wider mb-1.5'>
                {t.aiProjects.implementedSolution}
              </p>
              <p className='text-sm text-(--text-primary) leading-relaxed text-pretty'>
                {solution}
              </p>
            </div>
          </div>
        </div>

        <div className='space-y-4 pt-1'>
          {/* n8n & Integration Stack Pills */}
          <div
            className='flex flex-wrap gap-1.5'
            role='list'
            aria-label={
              language === 'en'
                ? 'Automation stack and channels'
                : 'Stack de automatización y canales'
            }
          >
            {visibleTools.map((tool) => {
              const isHighlighted = HIGHLIGHT_TOOLS.some((kw) =>
                tool.toLowerCase().includes(kw),
              );

              return (
                <span
                  key={tool}
                  role='listitem'
                  className={
                    isHighlighted
                      ? 'px-2.5 py-1 text-xs font-semibold rounded-md bg-(--accent-light) text-(--accent) border border-(--accent)/20'
                      : 'px-2.5 py-1 text-xs font-medium rounded-md bg-(--bg-main) border border-(--border-color) text-(--text-muted)'
                  }
                >
                  {tool}
                </span>
              );
            })}
            {remainingToolsCount > 0 && (
              <span
                role='listitem'
                title={project.n8nTools.slice(4).join(', ')}
                className='px-2 py-1 text-xs font-medium rounded-md bg-(--bg-main) border border-(--border-color) text-(--text-muted)'
              >
                +{remainingToolsCount}
              </span>
            )}
          </div>

          {/* Inline Accordion: role highlights */}
          <div className='border-t border-(--border-color) pt-3.5'>
            <button
              id={buttonId}
              type='button'
              aria-expanded={isExpanded}
              aria-controls={panelId}
              onClick={onToggle}
              className='w-full flex items-center justify-between gap-2 text-xs font-semibold text-(--text-primary) hover:text-(--accent) transition-colors cursor-pointer rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent) focus-visible:ring-offset-2 ring-offset-(--bg-card)'
            >
              <span className='flex items-center gap-1.5 text-left'>
                <LuWorkflow
                  className='w-3.5 h-3.5 text-(--accent) shrink-0'
                  aria-hidden='true'
                />
                <span>
                  {t.aiProjects.myRole} ({roleHighlights.length}{' '}
                  {t.aiProjects.pointsSuffix})
                </span>
              </span>

              {isExpanded ? (
                <LuMinus
                  className='w-4 h-4 text-(--accent) shrink-0'
                  aria-hidden='true'
                />
              ) : (
                <LuPlus
                  className='w-4 h-4 text-(--text-muted) shrink-0'
                  aria-hidden='true'
                />
              )}
            </button>

            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  id={panelId}
                  role='region'
                  aria-labelledby={buttonId}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { height: 'auto', opacity: 1 }
                  }
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className='overflow-hidden'
                >
                  <ul className='pt-3 space-y-2 border-t border-(--border-color)/60 mt-3'>
                    {roleHighlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        className='flex items-start gap-2.5 text-xs text-(--text-muted) leading-relaxed text-pretty'
                      >
                        <span
                          aria-hidden='true'
                          className='w-1.5 h-1.5 rounded-full bg-(--accent) mt-1.5 shrink-0'
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

/* ─── Section ──────────────────────────────────────────────────────────── */
export const AIProjects = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <motion.section
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      id='proyectos-ia'
      className='max-w-6xl mx-auto px-6 py-16 scroll-mt-10'
    >
      {/* Section header */}
      <div className='mb-10'>
        <h2 className='text-2xl sm:text-3xl font-bold tracking-tight text-(--text-primary)'>
          {t.aiProjects.title}
        </h2>
        <p className='text-sm text-(--text-muted) mt-1.5 max-w-2xl leading-relaxed text-pretty'>
          {t.aiProjects.subtitle}
        </p>
      </div>

      {/* Projects grid */}
      <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 items-start'>
        {aiProjectsData.map((project, index) => (
          <AIProjectCard
            key={project.id}
            project={project}
            index={index}
            isExpanded={expandedId === project.id}
            onToggle={() => handleToggle(project.id)}
          />
        ))}
      </div>
    </motion.section>
  );
};
