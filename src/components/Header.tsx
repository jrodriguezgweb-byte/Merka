import logoImage from '../../assets/imgs/logo.png';

type HeaderProps = {
  pendingCount: number;
};

export function Header({ pendingCount }: HeaderProps) {
  const label =
    pendingCount === 1 ? '1 producto pendiente' : `${pendingCount} productos pendientes`;

  return (
    <header className="rounded-4xl border border-white/70 bg-white/90 p-6 shadow-card backdrop-blur">
      <div className="flex items-start gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[22px] bg-mint p-3">
          <img src={logoImage} alt="Logo de La Lista" className="h-full w-full object-contain" />
        </div>

        <div className="min-w-0 space-y-2">
          <span className="inline-flex rounded-full bg-mint px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-pine">
            La Lista
          </span>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-ink">La Lista</h1>
            <p className="mt-1 text-sm text-ink/70">Lista familiar del supermercado</p>
          </div>
        </div>
      </div>

      <div className="mt-5 inline-flex rounded-3xl bg-sand px-4 py-3 text-sm font-medium text-ink">
        {label}
      </div>
    </header>
  );
}
