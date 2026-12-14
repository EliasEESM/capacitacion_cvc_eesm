import { useEffect, useRef } from 'react';
import katex from 'katex';

interface MathFormulaProps {
  tex: string;
  displayMode?: boolean;
  label?: string;
}

/**
 * Renderiza expresiones matemáticas con KaTeX local vía DOM directo (sin `dangerouslySetInnerHTML`).
 */
export function MathFormula({ tex, displayMode = true, label }: MathFormulaProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    katex.render(tex, el, { displayMode, throwOnError: false });
  }, [tex, displayMode]);

  return (
    <div
      ref={containerRef}
      className={displayMode ? 'cv-formula-stage' : 'inline-block'}
      aria-label={label}
    />
  );
}
