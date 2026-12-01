export const COIN_SWAY_DEGREES = 25;
export const COIN_SWAY_PERIOD_SECONDS = 16;

/** Viewer-facing yaw only: never turn readable text upside down. */
export function coinYawDegrees(seconds: number, scrollProgress: number, pointerX = 0) {
  return Math.sin(seconds * Math.PI * 2 / COIN_SWAY_PERIOD_SECONDS) * COIN_SWAY_DEGREES
    + scrollProgress * 360 + pointerX * 10;
}