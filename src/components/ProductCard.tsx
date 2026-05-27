import { Check, Square, Trash2 } from 'lucide-react';
import type { GroceryItem } from '../types';

type ProductCardProps = {
  item: GroceryItem;
  isBusy?: boolean;
  onDelete: (item: GroceryItem) => void;
  onToggleStatus: (item: GroceryItem) => void;
};

export function ProductCard({
  item,
  isBusy = false,
  onDelete,
  onToggleStatus,
}: ProductCardProps) {
  const isPurchased = item.status === 'purchased';
  const categoryLabel = item.category === 'basic' ? 'Canasta básica' : 'Lujitos o antojos';

  return (
    <article
      className={`rounded-[24px] border p-4 shadow-card transition ${
        isPurchased
          ? 'border-sage bg-sage/55 text-ink/60'
          : 'border-white/70 bg-white/95 text-ink'
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3
              className={`text-base font-semibold ${
                isPurchased ? 'text-ink/55 line-through decoration-1' : 'text-ink'
              }`}
            >
              {item.name}
            </h3>
            <span
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${
                isPurchased
                  ? 'bg-white/75 text-moss'
                  : 'bg-mint text-pine'
              }`}
            >
              {isPurchased ? 'Comprado' : 'Pendiente'}
            </span>
          </div>

          <p className="mt-1.5 text-sm font-medium">{item.quantity} unidades</p>
          <p className="mt-0.5 text-sm text-ink/70">{categoryLabel}</p>
        </div>

        <div className="flex shrink-0 flex-col items-center justify-center gap-2 self-center">
          <button
            type="button"
            onClick={() => onToggleStatus(item)}
            disabled={isBusy}
            aria-label={isPurchased ? 'Volver a pendiente' : 'Marcar comprado'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sand bg-white text-ink transition hover:bg-sand/70 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span
              className={`inline-flex h-5 w-5 items-center justify-center rounded-md border ${
                isPurchased
                  ? 'border-[#076530] bg-[#076530] text-white'
                  : 'border-ink/30 bg-white text-transparent'
              }`}
            >
              {isPurchased ? <Check size={14} /> : <Square size={14} />}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onDelete(item)}
            disabled={isBusy}
            aria-label="Eliminar producto"
            style={{ backgroundColor: '#dc2626' }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
