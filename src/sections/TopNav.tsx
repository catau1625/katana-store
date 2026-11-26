import { ShoppingBag, Swords } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TopNavProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_ITEMS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#contacto', label: 'Contacto' },
];

export function TopNav({ cartCount, onOpenCart }: TopNavProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#inicio" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Swords className="h-4.5 w-4.5" aria-hidden />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold tracking-tight">Katana Creaciones</span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.25em] text-primary">web</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 sm:flex" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <Button variant="outline" size="sm" onClick={onOpenCart} aria-label={`Abrir carrito, ${cartCount} ítems`}>
          <ShoppingBag className="mr-2 h-4 w-4" aria-hidden />
          Carrito
          {cartCount > 0 && (
            <span className="ml-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 font-mono text-xs font-semibold text-primary-foreground">
              {cartCount}
            </span>
          )}
        </Button>
      </div>
    </header>
  );
}
