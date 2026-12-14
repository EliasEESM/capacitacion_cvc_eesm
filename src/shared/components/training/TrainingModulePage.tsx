import { useMemo, useState, type ReactNode } from 'react';
import { ArrowRight, Calculator, type LucideIcon } from 'lucide-react';

import { UI_COPY } from '../../copy/uiDictionary';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { ModulePageHeader } from '../ui/ModulePageHeader';
import { PracticeWorkshop, type WorkshopExercise } from './PracticeWorkshop';
import { StudyCardGrid, type StudySection } from './StudyCardGrid';
import { StudyCardModal, type FlatStudyCard } from './StudyCardModal';

export interface ReferenceParamItem {
  label: string;
  value: string;
}

interface TrainingModulePageProps {
  title: string;
  titleId: string;
  subtitle: string;
  icon: LucideIcon;
  extraActions?: ReactNode;
  workshopButtonLabel?: string;
  heroTitle: string;
  heroFormulas: ReactNode;
  referenceHeading: string;
  referenceParams: readonly ReferenceParamItem[];
  sections: readonly StudySection[];
  workshopIdPrefix: string;
  workshopTitle: string;
  workshopDescription: string;
  exercises: readonly WorkshopExercise[];
}

/** Plantilla maestra compartida para módulos técnicos con teoría, tarjetas modales y taller práctico. */
export function TrainingModulePage({
  title,
  titleId,
  subtitle,
  icon,
  extraActions,
  workshopButtonLabel = UI_COPY.actions.goToWorkshop,
  heroTitle,
  heroFormulas,
  referenceHeading,
  referenceParams,
  sections,
  workshopIdPrefix,
  workshopTitle,
  workshopDescription,
  exercises,
}: TrainingModulePageProps) {
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const flatCards = useMemo<FlatStudyCard[]>(
    () =>
      sections.flatMap((sec) =>
        sec.cards.map((card) => ({ ...card, sectionTitle: sec.title })),
      ),
    [sections],
  );

  const firstCardId = flatCards[0]?.id ?? null;

  return (
    <div className="space-y-8">
      <ModulePageHeader
        title={title}
        titleId={titleId}
        subtitle={subtitle}
        icon={icon}
        actions={
          <>
            <Button
              variant="primary"
              onClick={() => {
                if (firstCardId) setActiveCardId(firstCardId);
              }}
            >
              <span>{UI_COPY.actions.startGuided}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
            {extraActions}
            <Button
              variant="ghost"
              icon={Calculator}
              onClick={() =>
                document.getElementById('evaluacion')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              {workshopButtonLabel}
            </Button>
          </>
        }
      />

      <Card className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          <p className="text-sm font-semibold text-text-secondary">{heroTitle}</p>
          {heroFormulas}
        </div>

        <div className="space-y-3 border-t border-border-subtle pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
            {referenceHeading}
          </p>
          <dl className="space-y-2 text-sm">
            {referenceParams.map((param) => (
              <div
                key={param.label}
                className="flex flex-col gap-0.5 border-b border-border-subtle pb-2 last:border-b-0 last:pb-0"
              >
                <dt className="text-xs text-text-secondary">{param.label}</dt>
                <dd className="font-mono text-action">{param.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Card>

      <StudyCardGrid sections={sections} onOpenCard={setActiveCardId} />

      <PracticeWorkshop
        idPrefix={workshopIdPrefix}
        title={workshopTitle}
        description={workshopDescription}
        exercises={exercises}
      />

      <StudyCardModal
        cards={flatCards}
        activeCardId={activeCardId}
        onSelectCard={setActiveCardId}
      />
    </div>
  );
}
