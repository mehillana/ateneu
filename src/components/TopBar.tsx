import { PWAInstallButton } from './PWAInstallButton';

export type AppView = 'catalog' | 'path' | 'syllabus' | 'review';

interface TopBarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onContinuePrimary: () => void;
  primaryLabel: string;
}

export function TopBar({
  activeView,
  onNavigate,
  onContinuePrimary,
  primaryLabel
}: TopBarProps) {
  const navItems: Array<{ id: AppView; label: string }> = [
    { id: 'catalog', label: 'Catàleg' },
    { id: 'path', label: "Ruta d'estudi" },
    { id: 'syllabus', label: 'Temari i apunts' },
    { id: 'review', label: 'Repàs' }
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('catalog')}
          className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
        >
          Ateneu
        </button>

        <nav
          aria-label="Navegació principal"
          className="flex items-center gap-5 overflow-x-auto sm:gap-7"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`border-b-2 py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 ${
                  isActive
                    ? 'border-blue-700 text-slate-900'
                    : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <PWAInstallButton />
          <button
            type="button"
            onClick={onContinuePrimary}
            className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            {primaryLabel}
          </button>
        </div>
      </div>
    </header>
  );
}
