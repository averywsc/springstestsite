/**
 * Full-viewport non-interactive transparent "CONCEPT" watermark layered above
 * every page while staying visually balanced on both light and dark surfaces.
 */
export function ConceptWatermark() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[90] pointer-events-none select-none overflow-hidden flex items-center justify-center"
    >
      <span
        className="font-display font-extrabold uppercase whitespace-nowrap leading-none tracking-[0.22em] -rotate-[24deg] text-[clamp(4.25rem,17vw,14.5rem)]"
        style={{
          color: 'rgba(132, 150, 140, 0.18)',
          WebkitTextStroke: '1px rgba(11, 38, 26, 0.08)',
        }}
      >
        CONCEPT
      </span>
    </div>
  );
}
