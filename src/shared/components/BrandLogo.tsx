import { useEffect, useRef, useState } from 'react';

import { AppLink } from '../../core/router';
import { UI_COPY } from '../copy/uiDictionary';
import { CapLogoIcon } from './CapLogoIcon';
import { LOGO_FLIP_DELAY_MS, logoFace } from './brandLogoTiming';

interface BrandLogoProps {
  collapsed?: boolean;
}

const ROOT_CHARS = ['C', 'V', 'C'] as const;
const SUFFIX_CHARS = ['a', 'p', 'a', 'c', 'i', 't', 'a', 'c', 'i', 'ó', 'n'] as const;
const POP_ANIMATION = 'cv-logo-shrink-pop';

function LogoChar({ char, index, part }: { char: string; index: number; part: 'root' | 'suffix' }) {
  return (
    <span className="cv-logo-slot" data-part={part} data-index={index}>
      <span className="cv-logo-drop">
        <span className="cv-logo-glyph">{char}</span>
      </span>
    </span>
  );
}

/**
 * Wordmark animado `CVCapacitación` en Outfit Variable con `CapLogoIcon`:
 * al contraer el menú lateral, `apacitación` se repliega, `CVC` hace pop y gira en 3D mostrando `logo_cap.svg`.
 */
export function BrandLogo({ collapsed = false }: BrandLogoProps) {
  const prevCollapsed = useRef(collapsed);
  const [cascadeCycle, setCascadeCycle] = useState(0);
  const [expandCycle, setExpandCycle] = useState(0);
  const [collapseCycle, setCollapseCycle] = useState(0);
  const [settledCycle, setSettledCycle] = useState(0);

  useEffect(() => {
    if (prevCollapsed.current && !collapsed) {
      setExpandCycle((c) => c + 1);
    }
    if (!prevCollapsed.current && collapsed) {
      setCollapseCycle((c) => c + 1);
    }
    prevCollapsed.current = collapsed;
  }, [collapsed]);

  const popping = collapseCycle !== settledCycle;
  useEffect(() => {
    if (!popping) return undefined;
    const timer = window.setTimeout(() => setSettledCycle(collapseCycle), LOGO_FLIP_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [popping, collapseCycle]);

  const face = logoFace(collapsed, !popping);

  return (
    <AppLink
      to="/"
      className="cv-brand-logo"
      data-size="header"
      data-collapsed={collapsed ? 'true' : 'false'}
      aria-label={UI_COPY.nav.homeAria}
      title={UI_COPY.brand.title}
      onMouseEnter={() => setCascadeCycle((c) => c + 1)}
    >
      {!collapsed && <CapLogoIcon className="cv-brand-mark" />}
      <span className="sr-only">{UI_COPY.brand.title}</span>
      <span key={`track-${cascadeCycle}`} className="cv-logo-track" aria-hidden="true">
        <span className="cv-logo-flip" data-face={face}>
          <span className="cv-logo-flip-inner">
            <span className="cv-logo-face" data-face="monogram">
              <span
                className="cv-logo-root"
                data-pop={collapsed && popping ? 'true' : undefined}
                onAnimationEnd={(event) => {
                  if (event.animationName === POP_ANIMATION) setSettledCycle(collapseCycle);
                }}
              >
                {ROOT_CHARS.map((char, index) => (
                  <LogoChar key={`root-${index}`} char={char} index={index} part="root" />
                ))}
              </span>
            </span>
            <span className="cv-logo-face" data-face="matraz">
              <CapLogoIcon className="cv-logo-matraz" />
            </span>
          </span>
        </span>
        <span
          key={`suffix-${expandCycle}`}
          className="cv-logo-suffix"
          data-collapsed={collapsed ? 'true' : 'false'}
        >
          {SUFFIX_CHARS.map((char, index) => (
            <LogoChar
              key={`suffix-${index}`}
              char={char}
              index={ROOT_CHARS.length + index}
              part="suffix"
            />
          ))}
        </span>
      </span>
    </AppLink>
  );
}
