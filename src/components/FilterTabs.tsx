import type { FilterValue } from '../types';

type FilterTabsProps = {
  activeFilter: FilterValue;
  onChange: (filter: FilterValue) => void;
};

const tabs: Array<{ label: string; value: FilterValue }> = [
  { label: 'Todos', value: 'all' },
  { label: 'Pendientes', value: 'pending' },
  { label: 'Comprados', value: 'purchased' },
];

export function FilterTabs({ activeFilter, onChange }: FilterTabsProps) {
  return (
    <div className="grid grid-cols-3 gap-2 rounded-3xl bg-white/80 p-2 shadow-card">
      {tabs.map((tab) => {
        const isActive = activeFilter === tab.value;

        return (
          <button
            key={tab.value}
            type="button"
            onClick={() => onChange(tab.value)}
            className={`rounded-2xl px-3 py-3 text-sm font-semibold transition ${
              isActive
                ? 'bg-ink text-white'
                : 'bg-transparent text-ink/65 hover:bg-sand hover:text-ink'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
