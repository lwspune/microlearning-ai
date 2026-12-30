type Span = { top: number; bottom: number };

/** Air kept round what is scrolled to. */
const GAP = 16;

/**
 * Where to scroll so the newest point or step shows, with the figure below it when both fit;
 * null when it already does. All in the scrolled content's own pixels.
 */
export function followScroll({ view, newest, figure }: { view: { scrollTop: number; height: number }; newest: Span; figure?: Span }): number | null {
  const withFigure = figure && figure.top > newest.top && figure.bottom - newest.top <= view.height - 2 * GAP;
  const bottom = withFigure ? figure.bottom : newest.bottom;
  const showTop = newest.top - GAP;
  // Never past its first line, when it is taller than the view.
  if (bottom + GAP > view.scrollTop + view.height) {
    const target = Math.min(bottom + GAP - view.height, showTop);
    return target === view.scrollTop ? null : target;
  }
  return showTop < view.scrollTop ? showTop : null;
}
