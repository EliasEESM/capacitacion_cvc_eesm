import { useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

import { UI_COPY } from '../../copy/uiDictionary';
import { Button } from '../ui/Button';
import { ModalDialog } from '../ui/ModalDialog';
import { MetaText } from '../ui/StatusBadge';
import type { StudyCardItem } from './StudyCardGrid';

export interface FlatStudyCard extends StudyCardItem {
  sectionTitle: string;
}

interface StudyCardModalProps {
  cards: readonly FlatStudyCard[];
  activeCardId: string | null;
  onSelectCard: (cardId: string | null) => void;
}

export function StudyCardModal({ cards, activeCardId, onSelectCard }: StudyCardModalProps) {
  const index = activeCardId ? cards.findIndex((c) => c.id === activeCardId) : -1;
  const activeCard = index >= 0 ? cards[index] : undefined;

  useEffect(() => {
    if (index < 0) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft' && index > 0) {
        const prev = cards[index - 1];
        if (prev) onSelectCard(prev.id);
      } else if (event.key === 'ArrowRight' && index < cards.length - 1) {
        const next = cards[index + 1];
        if (next) onSelectCard(next.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [index, cards, onSelectCard]);

  return (
    <ModalDialog
      open={Boolean(activeCard)}
      onOpenChange={(open) => {
        if (!open) onSelectCard(null);
      }}
      title={activeCard?.title ?? ''}
      subtitle={activeCard ? `${activeCard.code} · ${activeCard.sectionTitle}` : undefined}
      className="cv-dialog-wide"
      footer={
        activeCard ? (
          <>
            <Button
              variant="secondary"
              size="sm"
              icon={ArrowLeft}
              disabled={index <= 0}
              onClick={() => {
                const prev = cards[index - 1];
                if (prev) onSelectCard(prev.id);
              }}
            >
              {UI_COPY.actions.previousCard}
            </Button>
            <MetaText mono>
              Ficha {index + 1} de {cards.length}
            </MetaText>
            <Button
              variant="primary"
              size="sm"
              disabled={index >= cards.length - 1}
              onClick={() => {
                const next = cards[index + 1];
                if (next) onSelectCard(next.id);
              }}
            >
              <span>{UI_COPY.actions.nextCard}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </>
        ) : undefined
      }
    >
      {activeCard ? <div className="space-y-4">{activeCard.renderBody()}</div> : null}
    </ModalDialog>
  );
}
