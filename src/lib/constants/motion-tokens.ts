/**
 * Motion Tokens — Volume III §5
 *
 * Tokens de motion para GSAP, Framer Motion e animações nativas.
 * Não duplicar responsabilidades: CSS tokens para estilos,
 * este arquivo para lógica de motion em JS.
 */
export const motionTokens = {
  duration: {
    instant: 0.12,
    fast: 0.22,
    base: 0.42,
    slow: 0.72,
    cinematic: 1.2,
  },
  ease: {
    standard: [0.22, 1, 0.36, 1] as const,
    enter: [0.16, 1, 0.3, 1] as const,
    exit: [0.7, 0, 0.84, 0] as const,
    linear: [0, 0, 1, 1] as const,
  },
  distance: {
    xs: 4,
    sm: 10,
    md: 24,
    lg: 48,
    xl: 96,
  },
} as const;

export type MotionDuration = keyof typeof motionTokens.duration;
export type MotionEase = keyof typeof motionTokens.ease;
export type MotionDistance = keyof typeof motionTokens.distance;
