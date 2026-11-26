# Katana Creaciones Web — Tienda de servicios

Tienda/catálogo online de **Katana Creaciones Web**: servicios de desarrollo con precios claros, carrito funcional y solicitud de cotización por correo. Sucesora moderna del catálogo Flask `pag_catalogo_y_foro` (2022, archivado).

## Funcionalidades

- **Catálogo de servicios** con precios en CLP: Página Web, Aplicaciones, Mantenimiento
- **Carrito funcional**: agregar/quitar, cantidades (meses para mantenimiento), total estimado
- **Persistencia** del carrito en `localStorage`
- **Cotización por correo**: genera el resumen del pedido vía `mailto:` o lo copia al portapapeles
- **Showcase de proyectos**: ForestIA, Wisapp, ConceTour3D con enlaces a sus repos
- Diseño con la paleta oficial de la marca (`#05060E · #12163A · #2E1A63 · #5B2A86 · #B14AED`), fuentes autoalojadas y responsive

## Stack

React + TypeScript + Vite · Tailwind CSS + shadcn/ui · lucide-react

## Desarrollo

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # build de producción → dist/
```

## Estructura

```
src/
├── lib/          Datos del negocio (servicios, proyectos), formato CLP
├── hooks/        useCart (estado + persistencia)
├── sections/     TopNav, Hero, Services, Projects, Contact, CartDrawer
└── App.tsx       Composición
```
