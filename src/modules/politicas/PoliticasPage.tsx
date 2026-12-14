import { useMemo, useState } from 'react';
import { BookOpen, Play, ShieldCheck, Volume2, VolumeX } from 'lucide-react';

import type { TrainingModuleProps } from '../../core/moduleRegistry';
import { Button, IconButton } from '../../shared/components/ui/Button';
import { Card } from '../../shared/components/ui/Card';
import { ModulePageHeader } from '../../shared/components/ui/ModulePageHeader';
import { TabBar, TabPanel, type TabItem } from '../../shared/components/ui/TabBar';
import { UI_COPY } from '../../shared/copy/uiDictionary';
import { DinamicaView } from './DinamicaView';
import { ExposicionView } from './ExposicionView';
import { POLICY_FLASHCARDS, POLICY_SCENARIOS, POLITICAS_META } from './politicasData';
import { SoundEngine } from './soundEngine';

type PoliticasTab = 'resumen' | 'exposicion' | 'dinamica';

export function PoliticasPage({ title, icon }: TrainingModuleProps) {
  const [tab, setTab] = useState<PoliticasTab>('resumen');
  const [muted, setMuted] = useState(false);
  const sound = useMemo(() => new SoundEngine(), []);

  const tabs: TabItem<PoliticasTab>[] = [
    { id: 'resumen', label: 'Resumen', icon: ShieldCheck },
    { id: 'exposicion', label: 'Exposición', icon: BookOpen, count: POLICY_FLASHCARDS.length },
    { id: 'dinamica', label: 'Dinámica', icon: Play, count: POLICY_SCENARIOS.length },
  ];

  return (
    <div className="space-y-6">
      <ModulePageHeader
        title={title}
        titleId="politicas-title"
        subtitle={`${POLITICAS_META.standard} · Revisión ${POLITICAS_META.year}`}
        icon={icon}
        actions={
          <IconButton
            label={muted ? 'Activar sonido de dinámica' : 'Silenciar sonido de dinámica'}
            icon={muted ? VolumeX : Volume2}
            aria-pressed={muted}
            onClick={() => setMuted(sound.toggleMute())}
          />
        }
      />

      <TabBar
        idPrefix="politicas"
        label="Vistas del módulo de políticas"
        tabs={tabs}
        value={tab}
        onChange={setTab}
      />

      <TabPanel idPrefix="politicas" value={tab}>
        {tab === 'resumen' && (
          <Card className="space-y-6 p-6">
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-text-primary">
                Políticas y Objetivos Organizacionales CVC 2026
              </h2>
              <p className="text-sm text-text-secondary">
                Exposición oficial de la Política de Calidad, 7 Objetivos Organizacionales y 14
                Políticas Complementarias basadas en {POLITICAS_META.standard}.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="cv-soft-callout space-y-2" data-tone="brand">
                <p className="text-sm font-semibold text-text-primary">22 Tarjetas Oficiales</p>
                <p className="text-sm text-text-secondary">
                  1 Política de Calidad, 7 Objetivos Organizacionales y 14 Políticas
                  Complementarias con cita textual oficial e interpretación práctica en campo y
                  laboratorio.
                </p>
              </div>
              <div className="cv-soft-callout space-y-2" data-tone="info">
                <p className="text-sm font-semibold text-text-primary">
                  Dinámica de 16 Escenarios
                </p>
                <p className="text-sm text-text-secondary">
                  Evaluación por turnos (1 a 5 participantes o equipos) sobre situaciones reales en
                  planta, cotizaciones, ensayos de aptitud, calibraciones y ética profesional.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
              <p className="text-xs text-text-muted">
                Desarrollado en {UI_COPY.brand.shortCompany} por Elías Eduardo Sánchez Mora
              </p>
              <div className="flex flex-wrap gap-2">
                <Button variant="primary" icon={BookOpen} onClick={() => setTab('exposicion')}>
                  Ir a Exposición (22)
                </Button>
                <Button variant="secondary" icon={Play} onClick={() => setTab('dinamica')}>
                  Ir a Dinámica (16)
                </Button>
              </div>
            </div>
          </Card>
        )}

        {tab === 'exposicion' && <ExposicionView />}
        {tab === 'dinamica' && <DinamicaView sound={sound} />}
      </TabPanel>
    </div>
  );
}
