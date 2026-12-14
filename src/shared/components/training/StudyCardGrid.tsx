import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

import { UI_COPY } from '../../copy/uiDictionary';
import { AppIcon } from '../ui/AppIcon';
import { MetaText } from '../ui/StatusBadge';

export interface StudyCardItem {
  id: string;
  code: string;
  tag: string;
  title: string;
  excerpt: string;
  span?: 'half' | 'full';
  renderBody: () => ReactNode;
}

export interface StudySection {
  id: string;
  title: string;
  subtitle: string;
  cards: readonly StudyCardItem[];
}

interface StudyCardGridProps {
  sections: readonly StudySection[];
  onOpenCard: (cardId: string) => void;
}

export function StudyCardGrid({ sections, onOpenCard }: StudyCardGridProps) {
  return (
    <div className="space-y-8">
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="space-y-4">
          <div className="border-b border-border-subtle pb-3">
            <h2 className="text-xl font-bold text-text-primary">{section.title}</h2>
            <p className="text-sm text-text-secondary">{section.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {section.cards.map((card) => (
              <button
                key={card.id}
                type="button"
                className={card.span === 'full' ? 'cv-study-card md:col-span-2' : 'cv-study-card'}
                onClick={() => onOpenCard(card.id)}
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <MetaText tone="brand" mono>
                      {card.code}
                    </MetaText>
                    <MetaText>{card.tag}</MetaText>
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary">{card.title}</h3>
                  <p className="text-sm text-text-secondary">{card.excerpt}</p>
                </div>
                <div className="flex items-center justify-between border-t border-border-subtle pt-3 text-sm font-semibold text-action">
                  <span>{UI_COPY.actions.openCard}</span>
                  <AppIcon icon={ArrowRight} size={16} />
                </div>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
