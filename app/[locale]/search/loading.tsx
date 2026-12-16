export default function Loading() {
  return (
    <div className="container-page py-16" aria-busy="true">
      <div role="status" className="animate-pulse space-y-6">
        <span className="sr-only">Loading… / Cargando…</span>
        <div className="h-10 w-2/3 rounded-lg bg-sage-light" />
        <div className="h-5 w-1/2 rounded bg-sage-light" />
        <div className="grid gap-6 pt-6 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-48 rounded-2xl bg-white" />
          ))}
        </div>
      </div>
    </div>
  );
}
