import { useEffect, useState } from 'react';
import type { GroceryItem, GroceryItemInput } from '../types';

type ProductFormProps = {
  isOpen: boolean;
  isSaving: boolean;
  editingItem: GroceryItem | null;
  onClose: () => void;
  onSubmit: (values: GroceryItemInput) => Promise<void>;
};

const initialValues: GroceryItemInput = {
  name: '',
  quantity: 1,
  category: 'basic',
};

export function ProductForm({
  isOpen,
  isSaving,
  editingItem,
  onClose,
  onSubmit,
}: ProductFormProps) {
  const [values, setValues] = useState<GroceryItemInput>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof GroceryItemInput, string>>>({});

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    if (editingItem) {
      setValues({
        name: editingItem.name,
        quantity: editingItem.quantity,
        category: editingItem.category,
      });
      setErrors({});
      return;
    }

    setValues(initialValues);
    setErrors({});
  }, [editingItem, isOpen]);

  if (!isOpen) {
    return null;
  }

  const validate = () => {
    const nextErrors: Partial<Record<keyof GroceryItemInput, string>> = {};

    if (!values.name.trim()) {
      nextErrors.name = 'Ingresa el nombre del producto.';
    }

    if (values.quantity <= 0) {
      nextErrors.quantity = 'La cantidad debe ser mayor a 0.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    await onSubmit({
      name: values.name.trim(),
      quantity: values.quantity,
      category: values.category,
    });
  };

  const title = editingItem ? 'Editar producto' : 'Agregar producto';

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/30 px-3 pb-3 pt-10 backdrop-blur-sm sm:items-center">
      <div className="max-h-[95vh] w-full max-w-lg overflow-y-auto rounded-[32px] bg-white p-6 shadow-card">
        <div className="mb-5">
          <h2 className="text-2xl font-semibold text-ink">{title}</h2>
          <p className="mt-1 text-sm text-ink/65">Agrega solo lo esencial para que sea rápido.</p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <Field
            label="Producto"
            value={values.name}
            onChange={(value) => setValues((current) => ({ ...current, name: value }))}
            error={errors.name}
            placeholder="Leche sin lactosa"
          />

          <div className="grid grid-cols-2 gap-3">
            <Field
              label="Cantidad"
              value={String(values.quantity)}
              onChange={(value) =>
                setValues((current) => ({
                  ...current,
                  quantity: Number(value) || 0,
                }))
              }
              error={errors.quantity}
              type="number"
              min="1"
            />
          </div>

          <div>
            <span className="mb-2 block text-sm font-semibold text-ink">Sección</span>
            <div className="grid grid-cols-2 gap-3">
              <CategoryButton
                label="Canasta básica"
                isActive={values.category === 'basic'}
                onClick={() => setValues((current) => ({ ...current, category: 'basic' }))}
              />
              <CategoryButton
                label="Lujitos o antojos"
                isActive={values.category === 'treats'}
                onClick={() => setValues((current) => ({ ...current, category: 'treats' }))}
              />
            </div>
          </div>

          <div className="flex flex-col-reverse items-center justify-center gap-3 pt-2 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              className="rounded-2xl bg-sand px-5 py-3 text-sm font-semibold text-ink transition hover:bg-mint"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSaving}
              style={{ backgroundColor: '#076530' }}
              className="rounded-2xl border border-[#076530] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? 'Guardando...' : editingItem ? 'Guardar cambios' : 'Agregar producto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

type CategoryButtonProps = {
  label: string;
  isActive: boolean;
  onClick: () => void;
};

function CategoryButton({ label, isActive, onClick }: CategoryButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={isActive ? { backgroundColor: '#e4f2e9', borderColor: '#076530', color: '#076530' } : undefined}
      className={`rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${
        isActive
          ? ''
          : 'border-sand bg-sand/60 text-ink hover:bg-white'
      }`}
    >
      {label}
    </button>
  );
}

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  min?: string;
};

function Field({ label, value, onChange, error, placeholder, type = 'text', min }: FieldProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-ink">{label}</span>
      <input
        type={type}
        min={min}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={`w-full rounded-2xl border px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink/35 ${
          error
            ? 'border-pine bg-mint focus:border-pine'
            : 'border-sand bg-sand/60 focus:border-pine focus:bg-white'
        }`}
      />
      {error ? <span className="mt-2 block text-xs font-medium text-pine">{error}</span> : null}
    </label>
  );
}
