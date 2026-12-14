import { useMemo, useState } from 'react';
import { Award, CheckCircle2, Play, RotateCcw, Users, XCircle } from 'lucide-react';

import { SEVERITY_META } from '../../shared/copy/statusDictionary';
import { AppIcon } from '../../shared/components/ui/AppIcon';
import { Button } from '../../shared/components/ui/Button';
import { Card } from '../../shared/components/ui/Card';
import { SegmentedControl, type SegmentedOption } from '../../shared/components/ui/SegmentedControl';
import { Badge, MetaText } from '../../shared/components/ui/StatusBadge';
import {
  METROLOGY_AVATARS,
  POLICY_SCENARIOS,
  type MetrologyAvatar,
  type PolicyScenario,
} from './politicasData';
import type { SoundEngine } from './soundEngine';

type GamePhase = 'setup' | 'playing' | 'finished';

interface PlayerState {
  id: number;
  name: string;
  avatarId: string;
  score: number;
  firstHits: number;
  secondHits: number;
  sentToReserve: number;
}

interface TurnOutcome {
  kind: 'correct-first' | 'correct-second' | 'wrong-first' | 'wrong-second-reserve';
  message: string;
  justification?: string;
}

const PLAYER_COUNT_OPTIONS: readonly SegmentedOption<string>[] = [
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3' },
  { value: '4', label: '4' },
  { value: '5', label: '5' },
];

function createInitialPool(): PlayerState[] {
  return [1, 2, 3, 4, 5].map((id) => ({
    id,
    name: '',
    avatarId: `Jugador ${id}`,
    score: 0,
    firstHits: 0,
    secondHits: 0,
    sentToReserve: 0,
  }));
}

function getAvatarMeta(avatarId: string): MetrologyAvatar {
  return METROLOGY_AVATARS.find((a) => a.id === avatarId) ?? METROLOGY_AVATARS[0]!;
}

export function DinamicaView({ sound }: { sound: SoundEngine }) {
  const [phase, setPhase] = useState<GamePhase>('setup');
  const [playerCount, setPlayerCount] = useState(4);
  const [pool, setPool] = useState<PlayerState[]>(createInitialPool);
  const [players, setPlayers] = useState<PlayerState[]>([]);
  const [currentPlayerIdx, setCurrentPlayerIdx] = useState(0);
  const [mainQueue, setMainQueue] = useState<PolicyScenario[]>([]);
  const [reserveQueue, setReserveQueue] = useState<PolicyScenario[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<PolicyScenario | null>(null);
  const [fromReserve, setFromReserve] = useState(false);
  const [attemptsOnCurrent, setAttemptsOnCurrent] = useState(0);
  const [disabledLetters, setDisabledLetters] = useState<string[]>([]);
  const [turnResolved, setTurnResolved] = useState(false);
  const [outcome, setOutcome] = useState<TurnOutcome | null>(null);
  const [resolvedCount, setResolvedCount] = useState(0);

  const setupPlayers = useMemo(() => pool.slice(0, playerCount), [pool, playerCount]);
  const canStart = setupPlayers.every((p) => p.name.trim().length > 0);

  const handleStart = () => {
    if (!canStart) return;
    sound.init();
    const initialized = setupPlayers.map((p) => ({
      ...p,
      name: p.name.trim(),
      score: 0,
      firstHits: 0,
      secondHits: 0,
      sentToReserve: 0,
    }));
    const [first, ...rest] = POLICY_SCENARIOS;
    setPlayers(initialized);
    setCurrentPlayerIdx(0);
    setMainQueue(rest);
    setReserveQueue([]);
    setCurrentQuestion(first ?? null);
    setFromReserve(false);
    setAttemptsOnCurrent(0);
    setDisabledLetters([]);
    setTurnResolved(false);
    setOutcome(null);
    setResolvedCount(0);
    setPhase(first ? 'playing' : 'finished');
  };

  const handleReset = () => {
    setPhase('setup');
    setOutcome(null);
    setDisabledLetters([]);
    setTurnResolved(false);
  };

  const handleAnswer = (letter: string) => {
    if (phase !== 'playing' || !currentQuestion || turnResolved || disabledLetters.includes(letter)) {
      return;
    }

    const activePlayer = players[currentPlayerIdx];
    if (!activePlayer) return;

    const isCorrect = letter === currentQuestion.correctLetter;

    if (isCorrect) {
      setTurnResolved(true);
      setResolvedCount((c) => c + 1);
      const isFirst = attemptsOnCurrent === 0;
      const pts = isFirst ? 2 : 1;
      sound.playDing(isFirst);

      setPlayers((prev) =>
        prev.map((p, idx) =>
          idx === currentPlayerIdx
            ? {
                ...p,
                score: p.score + pts,
                firstHits: p.firstHits + (isFirst ? 1 : 0),
                secondHits: p.secondHits + (isFirst ? 0 : 1),
              }
            : p,
        ),
      );

      setOutcome({
        kind: isFirst ? 'correct-first' : 'correct-second',
        message: isFirst
          ? `¡Excelente, ${activePlayer.name}! Acierto al primer intento (+2 puntos).`
          : `¡Bien resuelto en la segunda oportunidad, ${activePlayer.name}! (+1 punto).`,
        justification: currentQuestion.justification,
      });
      return;
    }

    const nextAttempts = attemptsOnCurrent + 1;
    setAttemptsOnCurrent(nextAttempts);
    setDisabledLetters((prev) => [...prev, letter]);

    if (nextAttempts === 1) {
      sound.playError(false);
      setOutcome({
        kind: 'wrong-first',
        message: 'Respuesta incorrecta. ¡Tienes una segunda oportunidad por +1 punto!',
      });
      return;
    }

    sound.playError(true);
    setTurnResolved(true);
    setPlayers((prev) =>
      prev.map((p, idx) =>
        idx === currentPlayerIdx ? { ...p, sentToReserve: p.sentToReserve + 1 } : p,
      ),
    );
    setReserveQueue((prev) => [...prev, currentQuestion]);
    setOutcome({
      kind: 'wrong-second-reserve',
      message:
        players.length > 1
          ? 'Segunda falla (0 puntos). El escenario pasa a la Reserva para volver al final y el turno continúa con el siguiente participante.'
          : 'Segunda falla (0 puntos). El escenario pasa a la Reserva para volver a intentarse al final.',
    });
  };

  const handleNextTurn = () => {
    setCurrentPlayerIdx((idx) => (idx + 1) % players.length);
    setAttemptsOnCurrent(0);
    setDisabledLetters([]);
    setTurnResolved(false);
    setOutcome(null);

    if (mainQueue.length > 0) {
      const [next, ...rest] = mainQueue;
      setMainQueue(rest);
      setCurrentQuestion(next ?? null);
      setFromReserve(false);
    } else if (reserveQueue.length > 0) {
      const [next, ...rest] = reserveQueue;
      setReserveQueue(rest);
      setCurrentQuestion(next ?? null);
      setFromReserve(true);
    } else {
      setCurrentQuestion(null);
      setPhase('finished');
      sound.playVictory();
    }
  };

  const leaderboard = useMemo(() => {
    const sorted = [...players].sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.firstHits - a.firstHits;
    });
    let currentRank = 1;
    return sorted.map((player, idx) => {
      const prev = sorted[idx - 1];
      if (idx > 0 && prev && player.score < prev.score) {
        currentRank += 1;
      }
      const isTied = sorted.filter((p) => p.score === player.score).length > 1;
      return { ...player, rank: currentRank, isTied };
    });
  }, [players]);

  if (phase === 'setup') {
    return (
      <Card className="space-y-6 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-text-primary">
              Configuración de la Dinámica (16 Escenarios)
            </h2>
            <p className="text-sm text-text-secondary">
              Registra de 1 a 5 participantes o equipos. Acierto al primer intento: +2 pts · segundo
              intento: +1 pt · dos fallos envían el escenario a la Reserva.
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-semibold text-text-secondary">Participantes</p>
            <SegmentedControl
              value={String(playerCount)}
              options={PLAYER_COUNT_OPTIONS}
              onChange={(v) => setPlayerCount(Number(v))}
              ariaLabel="Número de participantes"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {setupPlayers.map((player, idx) => {
            const avatar = getAvatarMeta(player.avatarId);
            return (
              <div key={player.id} className="cv-surface-panel space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <AppIcon icon={avatar.icon} size={18} className="text-action" />
                    <span className="text-sm font-semibold text-text-primary">
                      Participante {player.id}
                    </span>
                  </div>
                  <MetaText>{avatar.name}</MetaText>
                </div>

                <input
                  type="text"
                  value={player.name}
                  maxLength={36}
                  placeholder={`Nombre del participante o equipo ${player.id}`}
                  aria-label={`Nombre del participante ${player.id}`}
                  className="cv-input"
                  onChange={(e) => {
                    const value = e.target.value;
                    setPool((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, name: value } : item)),
                    );
                  }}
                />

                <div className="flex flex-wrap gap-1.5" role="group" aria-label={`Avatar de participante ${player.id}`}>
                  {METROLOGY_AVATARS.map((av) => (
                    <button
                      key={av.id}
                      type="button"
                      className="cv-chip-btn"
                      aria-pressed={player.avatarId === av.id}
                      onClick={() =>
                        setPool((prev) =>
                          prev.map((item, i) => (i === idx ? { ...item, avatarId: av.id } : item)),
                        )
                      }
                    >
                      <AppIcon icon={av.icon} size={14} />
                      <span>{av.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
          <MetaText>
            {canStart
              ? 'Todos los participantes están listos para iniciar.'
              : 'Ingresa el nombre de todos los participantes seleccionados para habilitar el inicio.'}
          </MetaText>
          <Button variant="primary" icon={Play} disabled={!canStart} onClick={handleStart}>
            Iniciar dinámica de 16 escenarios
          </Button>
        </div>
      </Card>
    );
  }

  if (phase === 'finished') {
    return (
      <Card className="space-y-6 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-4">
          <div className="flex items-center gap-3">
            <AppIcon icon={Award} size={24} className="text-action" />
            <div>
              <h2 className="text-xl font-bold text-text-primary">Resultados Finales</h2>
              <p className="text-sm text-text-secondary">
                Se completaron los {POLICY_SCENARIOS.length} escenarios normativos CVC 2026.
              </p>
            </div>
          </div>
          <Button variant="primary" icon={RotateCcw} onClick={handleReset}>
            Jugar de nuevo
          </Button>
        </div>

        <div className="cv-table-wrap">
          <table className="cv-table">
            <thead>
              <tr>
                <th>Lugar</th>
                <th>Participante</th>
                <th>Puntos</th>
                <th>1er intento</th>
                <th>2do intento</th>
                <th>Enviados a Reserva</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((player) => {
                const avatar = getAvatarMeta(player.avatarId);
                return (
                  <tr key={player.id}>
                    <td className="font-mono">
                      #{player.rank}
                      {player.isTied ? ' (Empate)' : ''}
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <AppIcon icon={avatar.icon} size={16} className="text-action" />
                        <span className="font-semibold text-text-primary">{player.name}</span>
                      </div>
                    </td>
                    <td className="font-mono text-action">{player.score} pts</td>
                    <td className="font-mono">{player.firstHits}</td>
                    <td className="font-mono">{player.secondHits}</td>
                    <td className="font-mono">{player.sentToReserve}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    );
  }

  const activePlayer = players[currentPlayerIdx];
  if (!activePlayer || !currentQuestion) return null;
  const activeAvatar = getAvatarMeta(activePlayer.avatarId);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <Card className="space-y-5 p-6 lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
          <div className="flex items-center gap-2">
            <AppIcon icon={activeAvatar.icon} size={20} className="text-action" />
            <div>
              <p className="text-xs font-semibold text-text-muted">Turno actual</p>
              <p className="text-base font-bold text-text-primary">{activePlayer.name}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {fromReserve && <Badge tone="warning">Escenario de Reserva</Badge>}
            <MetaText mono>
              Resueltos: {resolvedCount}/{POLICY_SCENARIOS.length} · Reserva: {reserveQueue.length}
            </MetaText>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-lg font-bold text-text-primary">{currentQuestion.title}</h2>
          <p className="text-sm leading-relaxed text-text-secondary">{currentQuestion.context}</p>
          <p className="text-base font-semibold text-text-primary">{currentQuestion.question}</p>
        </div>

        <div className="space-y-2">
          {currentQuestion.options.map((opt) => {
            const isDisabled = turnResolved || disabledLetters.includes(opt.letter);
            let state: 'correct' | 'wrong' | undefined;
            if (disabledLetters.includes(opt.letter)) state = 'wrong';
            if (turnResolved && opt.letter === currentQuestion.correctLetter && outcome?.kind !== 'wrong-second-reserve') {
              state = 'correct';
            }

            return (
              <button
                key={opt.letter}
                type="button"
                className="cv-option-btn"
                data-state={state}
                disabled={isDisabled}
                onClick={() => handleAnswer(opt.letter)}
              >
                <span>
                  <strong>{opt.letter})</strong> {opt.text}
                </span>
                {state === 'correct' && <AppIcon icon={CheckCircle2} size={18} />}
                {state === 'wrong' && <AppIcon icon={XCircle} size={18} />}
              </button>
            );
          })}
        </div>

        {outcome && (
          <div
            className="cv-alert"
            data-tone={
              outcome.kind === 'correct-first' || outcome.kind === 'correct-second'
                ? SEVERITY_META.SUCCESS.colorToken
                : outcome.kind === 'wrong-first'
                  ? SEVERITY_META.WARNING.colorToken
                  : SEVERITY_META.CRITICAL.colorToken
            }
          >
            <span className="cv-tone-icon">
              <AppIcon
                icon={
                  outcome.kind === 'correct-first' || outcome.kind === 'correct-second'
                    ? CheckCircle2
                    : XCircle
                }
                size={18}
              />
            </span>
            <div className="space-y-1">
              <p className="font-semibold">{outcome.message}</p>
              {outcome.justification && (
                <p className="text-text-secondary">{outcome.justification}</p>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
          <Button variant="ghost" size="sm" icon={RotateCcw} onClick={handleReset}>
            Reiniciar partida
          </Button>
          {turnResolved && (
            <Button variant="primary" onClick={handleNextTurn}>
              Continuar al siguiente escenario
            </Button>
          )}
        </div>
      </Card>

      <Card className="space-y-4 p-5">
        <div className="flex items-center gap-2 border-b border-border-subtle pb-3">
          <AppIcon icon={Users} size={18} className="text-text-secondary" />
          <h3 className="text-base font-semibold text-text-primary">Marcador en vivo</h3>
        </div>

        <ul className="space-y-2">
          {players.map((p, idx) => {
            const av = getAvatarMeta(p.avatarId);
            const isCurrent = idx === currentPlayerIdx;
            return (
              <li
                key={p.id}
                className={
                  isCurrent
                    ? 'cv-soft-callout flex items-center justify-between gap-2'
                    : 'cv-surface-panel flex items-center justify-between gap-2 px-4 py-3'
                }
                data-tone={isCurrent ? 'brand' : undefined}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <AppIcon
                    icon={av.icon}
                    size={16}
                    className={isCurrent ? 'text-action' : 'text-text-secondary'}
                  />
                  <span className="truncate text-sm font-semibold text-text-primary">{p.name}</span>
                </div>
                <MetaText tone={isCurrent ? 'brand' : 'neutral'} mono>
                  {p.score} pts
                </MetaText>
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}
