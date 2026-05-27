# La Lista

Versión simple de una app web familiar para organizar compras del supermercado con React, TypeScript, Tailwind y Vite.

Esta etapa funciona sin base de datos. Los productos se guardan en `localStorage`, así que quedan persistidos en el navegador del dispositivo.

## Requisitos

- Node.js 20 o superior

## Correr localmente

```bash
npm install
npm run dev
```

La app quedará disponible normalmente en `http://localhost:5173`.

## Deploy en Vercel

1. Sube este proyecto a GitHub.
2. En Vercel importa el repositorio.
3. Usa los comandos por defecto:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Haz deploy.

## Qué incluye esta versión

- Agregar, editar y eliminar productos
- Marcar productos como pendientes o comprados
- Filtros por estado
- Contador de pendientes
- Sección `Canasta básica`
- Sección `Lujitos o antojos`
- Guardado local automático en el navegador

## Estructura principal

```text
src/
  App.tsx
  main.tsx
  index.css
  components/
    FilterTabs.tsx
    Header.tsx
    ProductCard.tsx
    ProductForm.tsx
  types.ts
```

## Preparado para la siguiente etapa

La estructura ya está lista para volver a conectar Supabase más adelante y sumar:

- Usuarios o grupo familiar
- Login simple con código familiar
- Historial de compras
- Estimación de precios
- Comparación entre supermercados
