export const LOGO_FLIP_DELAY_MS = 580;

export type LogoFace = 'monogram' | 'matraz';

export function logoFace(collapsed: boolean, popSettled: boolean): LogoFace {
  return collapsed && popSettled ? 'matraz' : 'monogram';
}
