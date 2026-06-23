export default function OfflinePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
      <span className="text-6xl" aria-hidden="true">
        📡
      </span>
      <h1 className="text-2xl font-bold text-[var(--text-primary)]">
        Sin conexión
      </h1>
      <p className="max-w-sm text-[var(--text-secondary)]">
        Parece que no tienes acceso a internet en este momento. Verifica tu
        conexión y vuelve a intentarlo.
      </p>
    </main>
  );
}
