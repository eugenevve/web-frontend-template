import { TooltipPlacement } from "./Tooltip.types";

const { TOP, BOTTOM, LEFT, RIGHT } = TooltipPlacement;
const OFFSET = 3;

const fit = (positions: number[], size: number, max: number) =>
  Math.max(0, Math.min(positions.find((p) => p >= 0 && p + size <= max) ?? positions[0], max - size));

export const placeTooltip = (placement: TooltipPlacement, anchor: HTMLElement, tooltip: HTMLElement) => {
  const a = anchor.getBoundingClientRect();
  const t = tooltip.getBoundingClientRect();

  const centerX = [(a.left + a.right - t.width) / 2];
  const centerY = [(a.top + a.bottom - t.height) / 2];
  const top = a.top - t.height - OFFSET;
  const bottom = a.bottom + OFFSET;
  const left = a.left - t.width - OFFSET;
  const right = a.right + OFFSET;

  const [xs, ys] = {
    [TOP]: [centerX, [top, bottom]],
    [BOTTOM]: [centerX, [bottom, top]],
    [LEFT]: [[left, right], centerY],
    [RIGHT]: [[right, left], centerY],
  }[placement];

  Object.assign(tooltip.style, {
    left: `${fit(xs, t.width, window.innerWidth)}px`,
    top: `${fit(ys, t.height, window.innerHeight)}px`,
  });
};
