import { useEffect, useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { FilterTabs } from './components/FilterTabs';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { ProductForm } from './components/ProductForm';
import { isSupabaseConfigured, supabase } from './lib/supabase';
import type { FilterValue, GroceryItem, GroceryItemInput, ProductCategory, ProductStatus } from './types';

const TABLE_NAME = 'grocery_items';
const categorySections: Array<{ key: ProductCategory; title: string; description: string }> = [
  {
    key: 'basic',
    title: 'Canasta básica',
    description: 'Lo importante para la casa y el día a día.',
  },
  {
    key: 'treats',
    title: 'Lujitos o antojos',
    description: 'Eso rico que queremos sumar a la compra.',
  },
];

export default function App() {
  const [items, setItems] = useState<GroceryItem[]>([]);
  const [filter, setFilter] = useState<FilterValue>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [busyItemId, setBusyItemId] = useState<string | null>(null);

  const pendingCount = items.filter((item) => item.status === 'pending').length;

  const filteredItems = useMemo(() => {
    if (filter === 'all') {
      return items;
    }

    return items.filter((item) => item.status === filter);
  }, [filter, items]);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setError('Falta configurar Supabase para compartir la lista entre la familia.');
      setIsLoading(false);
      return;
    }

    const client = supabase;

    void loadItems();

    const channel = client
      .channel('merka-grocery-items')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: TABLE_NAME },
        () => {
          void loadItems({ silent: true });
        },
      )
      .subscribe();

    const intervalId = window.setInterval(() => {
      void loadItems({ silent: true });
    }, 10000);

    return () => {
      window.clearInterval(intervalId);
      void client.removeChannel(channel);
    };
  }, []);

  async function loadItems(options?: { silent?: boolean }) {
    if (!supabase) {
      return;
    }

    if (!options?.silent) {
      setIsLoading(true);
    }

    const { data, error: supabaseError } = await supabase
      .from(TABLE_NAME)
      .select('*')
      .order('created_at', { ascending: false });

    if (supabaseError) {
      setError('No pudimos cargar la lista compartida.');
      setIsLoading(false);
      return;
    }

    setItems((data ?? []) as GroceryItem[]);
    setError(null);
    setIsLoading(false);
  }

  function openCreateForm() {
    setIsFormOpen(true);
  }

  function closeForm() {
    if (isSaving) {
      return;
    }

    setIsFormOpen(false);
  }

  async function handleSubmit(values: GroceryItemInput) {
    if (!supabase) {
      setError('Configura Supabase para poder agregar productos.');
      return;
    }

    setIsSaving(true);
    setError(null);

    const { data, error: supabaseError } = await supabase
      .from(TABLE_NAME)
      .insert({
        name: values.name,
        quantity: values.quantity,
        category: values.category,
        status: 'pending' satisfies ProductStatus,
      })
      .select()
      .single();

    if (supabaseError) {
      setError('No pudimos agregar el producto a la lista.');
      setIsSaving(false);
      return;
    }

    setItems((current) => [data as GroceryItem, ...current]);
    setIsSaving(false);
    setIsFormOpen(false);
  }

  async function handleDelete(item: GroceryItem) {
    if (!supabase) {
      setError('Configura Supabase para poder eliminar productos.');
      return;
    }

    const shouldDelete = window.confirm(`¿Eliminar "${item.name}" de la lista?`);

    if (!shouldDelete) {
      return;
    }

    setBusyItemId(item.id);
    setError(null);

    const { error: supabaseError } = await supabase.from(TABLE_NAME).delete().eq('id', item.id);

    if (supabaseError) {
      setError('No pudimos eliminar el producto.');
      setBusyItemId(null);
      return;
    }

    setItems((current) => current.filter((currentItem) => currentItem.id !== item.id));
    setBusyItemId(null);
  }

  async function handleToggleStatus(item: GroceryItem) {
    if (!supabase) {
      setError('Configura Supabase para poder actualizar productos.');
      return;
    }

    const nextStatus: ProductStatus = item.status === 'pending' ? 'purchased' : 'pending';

    setBusyItemId(item.id);
    setError(null);

    const { data, error: supabaseError } = await supabase
      .from(TABLE_NAME)
      .update({
        status: nextStatus,
        updated_at: new Date().toISOString(),
      })
      .eq('id', item.id)
      .select()
      .single();

    if (supabaseError) {
      setError('No pudimos actualizar el estado del producto.');
      setBusyItemId(null);
      return;
    }

    setItems((current) =>
      current.map((currentItem) => (currentItem.id === item.id ? (data as GroceryItem) : currentItem)),
    );
    setBusyItemId(null);
  }

  async function handleClearList() {
    if (!supabase) {
      setError('Configura Supabase para poder borrar la lista.');
      return;
    }

    const shouldClear = window.confirm(
      '¿Borrar toda la lista? Esta acción eliminará todos los productos para toda la familia.',
    );

    if (!shouldClear) {
      return;
    }

    setIsLoading(true);
    setError(null);

    const { error: supabaseError } = await supabase
      .from(TABLE_NAME)
      .delete()
      .in(
        'id',
        items.map((item) => item.id),
      );

    if (supabaseError) {
      setError('No pudimos borrar la lista completa.');
      setIsLoading(false);
      return;
    }

    setItems([]);
    setIsLoading(false);
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(228,242,233,0.95),_rgba(255,253,247,1)_42%,_rgba(238,244,239,0.9)_100%)]">
      <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-4 pb-8 pt-6 sm:px-6">
        <Header pendingCount={pendingCount} />

        <div className="mt-5 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={openCreateForm}
            disabled={!isSupabaseConfigured}
            style={{ backgroundColor: '#076530' }}
            className="inline-flex items-center justify-center gap-2 rounded-[24px] border border-[#076530] px-5 py-4 text-base font-semibold text-white shadow-card transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Plus size={20} />
            Agregar producto
          </button>

          {items.length > 0 ? (
            <button
              type="button"
              onClick={() => void handleClearList()}
              disabled={!isSupabaseConfigured || isLoading}
              className="inline-flex items-center justify-center gap-2 rounded-[24px] border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-600 shadow-card transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Trash2 size={16} />
              Borrar lista
            </button>
          ) : null}
        </div>

        {!isSupabaseConfigured ? (
          <div className="mt-5 rounded-3xl border border-pine/20 bg-white/90 p-5 shadow-card">
            <h2 className="text-lg font-semibold text-ink">Falta conectar Supabase</h2>
            <p className="mt-2 text-sm text-ink/70">
              Para que las 4 personas vean la misma lista, agrega <code>VITE_SUPABASE_URL</code> y{' '}
              <code>VITE_SUPABASE_ANON_KEY</code> en tu entorno.
            </p>
          </div>
        ) : null}

        <div className="mt-5">
          <FilterTabs activeFilter={filter} onChange={setFilter} />
        </div>

        {error ? (
          <div className="mt-5 rounded-3xl border border-pine/20 bg-mint px-4 py-3 text-sm font-medium text-pine">
            {error}
          </div>
        ) : null}

        <main className="mt-6 flex-1">
          {isLoading ? (
            <div className="rounded-[30px] bg-white/80 p-8 text-center text-sm font-medium text-ink/70 shadow-card">
              Cargando lista familiar...
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="rounded-[30px] bg-white/90 p-8 text-center shadow-card">
              <h2 className="text-lg font-semibold text-ink">La lista está vacía</h2>
              <p className="mt-2 text-sm text-ink/65">
                Agrega el primer producto y quedará visible para toda la familia.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {categorySections.map((section) => {
                const sectionItems = filteredItems.filter((item) => item.category === section.key);

                if (sectionItems.length === 0) {
                  return null;
                }

                const pendingInSection = sectionItems.filter((item) => item.status === 'pending').length;
                const purchasedInSection = sectionItems.filter((item) => item.status === 'purchased').length;

                return (
                  <section key={section.key} className="space-y-3">
                    <div className="rounded-[28px] border border-white/70 bg-white/85 p-5 shadow-card">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h2 className="text-lg font-semibold text-ink">{section.title}</h2>
                          <p className="mt-1 text-sm text-ink/65">{section.description}</p>
                        </div>
                        <div className="text-right text-xs font-semibold uppercase tracking-[0.18em] text-ink/45">
                          <div>{pendingInSection} pendientes</div>
                          <div className="mt-1">{purchasedInSection} comprados</div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {sectionItems.map((item) => (
                        <ProductCard
                          key={item.id}
                          item={item}
                          isBusy={busyItemId === item.id}
                          onDelete={(currentItem) => void handleDelete(currentItem)}
                          onToggleStatus={(currentItem) => void handleToggleStatus(currentItem)}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          )}
        </main>
      </div>

      <ProductForm
        isOpen={isFormOpen}
        isSaving={isSaving}
        editingItem={null}
        onClose={closeForm}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
