import { useState } from 'react';
import { Calculator, CheckCircle2, XCircle } from 'lucide-react';

import { SEVERITY_META } from '../../copy/statusDictionary';
import { UI_COPY } from '../../copy/uiDictionary';
import { AppIcon } from '../ui/AppIcon';
import { Card } from '../ui/Card';
import { MetaText } from '../ui/StatusBadge';
import { TabBar, type TabItem } from '../ui/TabBar';

export interface WorkshopOption {
  label: string;
  correct: boolean;
  feedback: string;
}

export interface WorkshopExercise {
  id: string;
  shortLabel: string;
  scenarioTitle: string;
  parametersText: string;
  readings: readonly string[];
  question: string;
  options: readonly WorkshopOption[];
  stepsSummary: readonly string[];
}

interface PracticeWorkshopProps {
  idPrefix: string;
  title: string;
  description: string;
  exercises: readonly WorkshopExercise[];
}

export function PracticeWorkshop({
  idPrefix,
  title,
  description,
  exercises,
}: PracticeWorkshopProps) {
  const [activeId, setActiveId] = useState(exercises[0]?.id ?? '');
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const tabs: TabItem<string>[] = exercises.map((ex, idx) => ({
    id: ex.id,
    label: `${UI_COPY.workshop.casePrefix} ${idx + 1}: ${ex.shortLabel}`,
  }));

  const activeExercise = exercises.find((ex) => ex.id === activeId) ?? exercises[0];
  if (!activeExercise) return null;

  const chosenIdx = answers[activeExercise.id];
  const chosenOption = chosenIdx !== undefined ? activeExercise.options[chosenIdx] : undefined;

  return (
    <section id="evaluacion" className="space-y-4">
      <Card className="space-y-5 p-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <AppIcon icon={Calculator} size={20} className="text-text-secondary" />
            <h2 className="text-xl font-bold text-text-primary">{title}</h2>
          </div>
          <p className="text-sm text-text-secondary">{description}</p>
        </div>

        <TabBar
          idPrefix={idPrefix}
          label="Casos del taller práctico"
          tabs={tabs}
          value={activeExercise.id}
          onChange={setActiveId}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="cv-surface-panel space-y-3 p-4">
            <h3 className="text-base font-semibold text-text-primary">{activeExercise.scenarioTitle}</h3>
            <p className="text-xs font-medium text-text-secondary">{activeExercise.parametersText}</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {activeExercise.readings.map((reading, idx) => (
                <div key={`${activeExercise.id}-r-${idx}`} className="cv-reading-pill">
                  <MetaText mono>t{idx + 1}</MetaText>
                  <span className="font-mono text-sm text-text-primary">{reading} °C</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-base font-semibold text-text-primary">{activeExercise.question}</p>
            <div className="space-y-2">
              {activeExercise.options.map((opt, optIdx) => {
                const letter = String.fromCharCode(65 + optIdx);
                let state: 'correct' | 'wrong' | undefined;
                if (chosenIdx !== undefined) {
                  if (opt.correct) state = 'correct';
                  else if (chosenIdx === optIdx) state = 'wrong';
                }
                return (
                  <button
                    key={`${activeExercise.id}-opt-${optIdx}`}
                    type="button"
                    className="cv-option-btn"
                    data-state={state}
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [activeExercise.id]: optIdx }))
                    }
                  >
                    <span>
                      <strong>{letter})</strong> {opt.label}
                    </span>
                    {chosenIdx !== undefined && opt.correct && (
                      <AppIcon icon={CheckCircle2} size={18} />
                    )}
                    {chosenIdx === optIdx && !opt.correct && <AppIcon icon={XCircle} size={18} />}
                  </button>
                );
              })}
            </div>

            {chosenOption && (
              <div
                className="cv-alert"
                data-tone={
                  chosenOption.correct
                    ? SEVERITY_META.SUCCESS.colorToken
                    : SEVERITY_META.CRITICAL.colorToken
                }
              >
                <span className="cv-tone-icon">
                  <AppIcon icon={chosenOption.correct ? CheckCircle2 : XCircle} size={18} />
                </span>
                <div className="space-y-1">
                  <p className="font-semibold">
                    {chosenOption.correct
                      ? UI_COPY.workshop.correctPrefix
                      : UI_COPY.workshop.wrongPrefix}
                  </p>
                  <p className="text-text-secondary">{chosenOption.feedback}</p>
                </div>
              </div>
            )}

            <details className="cv-soft-callout">
              <summary className="cursor-pointer text-sm font-semibold text-action">
                {UI_COPY.workshop.stepsSummary}
              </summary>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-text-secondary">
                {activeExercise.stepsSummary.map((line, i) => (
                  <li key={`${activeExercise.id}-step-${i}`} className="tabular">
                    {line}
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </Card>
    </section>
  );
}
