// Fixed atmosphere layer: graph-paper grid + signal glow + subtle grain.
export function SiteBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bp-glow absolute inset-x-0 top-0 h-[70vh]" />
      <div className="bp-grid absolute inset-0" />
      <div className="bp-grain absolute inset-0" />
    </div>
  );
}
