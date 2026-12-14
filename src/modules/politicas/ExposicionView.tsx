import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, FileText, Search, ShieldCheck, Target } from 'lucide-react';

import { AppIcon } from '../../shared/components/ui/AppIcon';
import { Button } from '../../shared/components/ui/Button';
import { Card } from '../../shared/components/ui/Card';
import { ModalDialog } from '../../shared/components/ui/ModalDialog';
import { SegmentedControl, type SegmentedOption } from '../../shared/components/ui/SegmentedControl';
import { Badge, MetaText } from '../../shared/components/ui/StatusBadge';
import {
  POLICY_FLASHCARDS,
  type PolicyCategory,
  type PolicyFlashcard,
} from './politicasData';

type CategoryFilter = 'todas' | PolicyCategory;

const FILTER_OPTIONS: readonly SegmentedOption<CategoryFilter>[] = [
  { value: 'todas', label: 'Todas (22)' },
  { value: 'calidad', label: 'Política de Calidad (1)' },
  { value: 'objetivos', label: 'Objetivos (7)' },
  { value: 'complementarias', label: 'Complementarias (14)' },
];

function categoryIcon(category: PolicyCategory) {
  if (category === 'calidad') return ShieldCheck;
  if (category === 'objetivos') return Target;
  return FileText;
}

export function ExposicionView() {
  const [category, setCategory] = useState<CategoryFilter>('todas');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filteredCards = useMemo<readonly PolicyFlashcard[]>(() => {
    const q = query.trim().toLowerCase();
    return POLICY_FLASHCARDS.filter((item) => {
      const catOk = category === 'todas' || item.category === category;
      const queryOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.officialText.toLowerCase().includes(q) ||
        item.interpretation.toLowerCase().includes(q);
      return catOk && queryOk;
    });
  }, [category, query]);

  const activeIdx = selectedId ? filteredCards.findIndex((c) => c.id === selectedId) : -1;
  const activeCard = activeIdx >= 0 ? filteredCards[activeIdx] : undefined;

  useEffect(() => {
    if (activeIdx < 0) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' && activeIdx < filteredCards.length - 1) {
        const next = filteredCards[activeIdx + 1];
        if (next) setSelectedId(next.id);
      } else if (event.key === 'ArrowLeft' && activeIdx > 0) {
        const prev = filteredCards[activeIdx - 1];
        if (prev) setSelectedId(prev.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIdx, filteredCards]);

  return (
    <div className="space-y-6">
      <Card className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between">
        <SegmentedControl
          value={category}
          options={FILTER_OPTIONS}
          onChange={(next) => {
            setCategory(next);
            setSelectedId(null);
          }}
          ariaLabel="Filtrar por clasificación de políticas"
        />

        <div className="relative min-w-0 lg:w-72">
          <AppIcon
            icon={Search}
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedId(null);
            }}
            placeholder="Buscar política u objetivo..."
            aria-label="Buscar política u objetivo"
            className="cv-input pl-9"
          />
        </div>
      </Card>

      {filteredCards.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-sm font-medium text-text-secondary">
            No se encontraron políticas u objetivos que coincidan con tu búsqueda.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredCards.map((card) => (
            <button
              key={card.id}
              type="button"
              className="cv-study-card"
              onClick={() => setSelectedId(card.id)}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <MetaText tone="brand" mono>
                    {card.code}
                  </MetaText>
                  <MetaText>{card.categoryLabel}</MetaText>
                </div>
                <div className="flex items-start gap-2">
                  <AppIcon
                    icon={categoryIcon(card.category)}
                    size={18}
                    className="mt-1 text-action"
                  />
                  <h3 className="text-base font-semibold text-text-primary">{card.title}</h3>
                </div>
                <p className="text-sm text-text-secondary">{card.interpretation}</p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3 text-sm font-semibold text-action">
                <span>Consultar texto oficial</span>
                <AppIcon icon={ArrowRight} size={16} />
              </div>
            </button>
          ))}
        </div>
      )}

      <ModalDialog
        open={Boolean(activeCard)}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null);
        }}
        title={activeCard?.title ?? ''}
        subtitle={activeCard ? `${activeCard.code} · ${activeCard.categoryLabel}` : undefined}
        className="cv-dialog-wide"
        footer={
          activeCard ? (
            <>
              <Button
                variant="secondary"
                size="sm"
                icon={ArrowLeft}
                disabled={activeIdx <= 0}
                onClick={() => {
                  const prev = filteredCards[activeIdx - 1];
                  if (prev) setSelectedId(prev.id);
                }}
              >
                Anterior
              </Button>
              <MetaText mono>
                Tarjeta {activeIdx + 1} de {filteredCards.length}
              </MetaText>
              <Button
                variant="primary"
                size="sm"
                disabled={activeIdx >= filteredCards.length - 1}
                onClick={() => {
                  const next = filteredCards[activeIdx + 1];
                  if (next) setSelectedId(next.id);
                }}
              >
                <span>Siguiente</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </>
          ) : undefined
        }
      >
        {activeCard && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {activeCard.tags.map((tag) => (
                <Badge key={tag} tone="brand">
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="cv-soft-callout space-y-2" data-tone="brand">
              <p className="text-xs font-semibold uppercase tracking-wider text-action">
                Fragmento oficial 2026
              </p>
              <p className="text-sm leading-relaxed text-text-primary">{activeCard.officialText}</p>
            </div>

            <div className="cv-surface-panel space-y-2 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                Aplicación práctica en laboratorio y campo
              </p>
              <p className="text-sm leading-relaxed text-text-secondary">
                {activeCard.interpretation}
              </p>
            </div>
          </div>
        )}
      </ModalDialog>
    </div>
  );
}
