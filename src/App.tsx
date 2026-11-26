import { TopNav } from '@/sections/TopNav';
import { Hero } from '@/sections/Hero';
import { Services } from '@/sections/Services';
import { Projects } from '@/sections/Projects';
import { Contact } from '@/sections/Contact';
import { CartDrawer } from '@/sections/CartDrawer';
import { useCart } from '@/hooks/useCart';

export default function App() {
  const cart = useCart();

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <TopNav cartCount={cart.count} onOpenCart={() => cart.setOpen(true)} />
      <main>
        <Hero />
        <Services onAdd={cart.add} />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-border py-8">
        <p className="text-center font-mono text-xs text-muted-foreground">
          © 2026 Katana Creaciones Web — Concepción, Chile
        </p>
      </footer>
      <CartDrawer cart={cart} />
    </div>
  );
}
