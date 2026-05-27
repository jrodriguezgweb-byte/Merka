# Merka

App web familiar para organizar compras del supermercado con React, TypeScript, Tailwind, Vite y Supabase.

Esta versión está lista para una lista compartida entre varias personas: el frontend vive en Vercel y los datos se guardan en Supabase.

## Requisitos

- Node.js 20 o superior
- Un proyecto en Supabase

## Variables de entorno

Crea un archivo `.env` en la raíz:

```env
VITE_SUPABASE_URL=tu_supabase_url
VITE_SUPABASE_ANON_KEY=tu_supabase_anon_key
```

## SQL para Supabase

En el SQL Editor de Supabase ejecuta esto:

```sql
create extension if not exists pgcrypto;

create table if not exists public.grocery_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  quantity numeric not null default 1,
  category text not null default 'basic' check (category in ('basic', 'treats')),
  status text not null default 'pending' check (status in ('pending', 'purchased')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_grocery_items_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists grocery_items_set_updated_at on public.grocery_items;

create trigger grocery_items_set_updated_at
before update on public.grocery_items
for each row
execute function public.set_grocery_items_updated_at();

alter table public.grocery_items enable row level security;

create policy "Public read grocery items"
on public.grocery_items
for select
to anon
using (true);

create policy "Public insert grocery items"
on public.grocery_items
for insert
to anon
with check (true);

create policy "Public update grocery items"
on public.grocery_items
for update
to anon
using (true)
with check (true);

create policy "Public delete grocery items"
on public.grocery_items
for delete
to anon
using (true);
```

## Correr localmente

```bash
npm install
npm run dev
```

La app quedará disponible normalmente en `http://localhost:5173`.

## Deploy en Vercel

1. Sube este proyecto a GitHub.
2. En Vercel importa el repositorio.
3. En `Settings > Environment Variables` agrega:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Usa los valores por defecto:
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Haz deploy.

## Qué incluye esta versión

- Agregar y eliminar productos
- Marcar productos como pendientes o comprados
- Filtros por estado
- Contador de pendientes
- Sección `Canasta básica`
- Sección `Lujitos o antojos`
- Lista compartida vía Supabase
- Sin login por ahora: una sola lista familiar común

## Estructura principal

```text
src/
  App.tsx
  main.tsx
  index.css
  lib/
    supabase.ts
  components/
    FilterTabs.tsx
    Header.tsx
    ProductCard.tsx
    ProductForm.tsx
  types.ts
```

## Siguiente etapa

La estructura ya está lista para sumar después:

- Usuarios o grupo familiar
- Login simple con código familiar
- Historial de compras
- Estimación de precios
- Comparación entre supermercados
