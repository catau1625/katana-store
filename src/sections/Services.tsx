import { Check, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SERVICES } from '@/lib/data';
import { formatCLP } from '@/lib/format';

interface ServicesProps {
  onAdd: (serviceId: string) => void;
}

export function Services({ onAdd }: ServicesProps) {
  return (
    <section id="servicios" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-primary">servicios</p>
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Precios claros, sin letra chica</h2>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Agrega lo que necesitas al carrito y solicita tu cotización. Cada proyecto incluye reunión
        inicial y propuesta detallada antes de partir.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {SERVICES.map((s) => (
          <article
            key={s.id}
            className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors duration-200 hover:border-primary/50"
          >
            <p className="font-mono text-xs text-primary">{s.tagline}</p>
            <h3 className="mt-2 text-xl font-bold">{s.nombre}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.descripcion}</p>

            <p className="mt-5">
              <span className="font-mono text-2xl font-semibold">{formatCLP(s.precio)}</span>
              <span className="ml-1 text-sm text-muted-foreground">/ {s.unidad}</span>
            </p>

            <ul className="mt-5 flex flex-col gap-2 border-t border-border pt-5">
              {s.incluye.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>

            <Button className="mt-6 w-full" onClick={() => onAdd(s.id)}>
              <Plus className="mr-2 h-4 w-4" aria-hidden />
              Agregar al carrito
            </Button>
          </article>
        ))}
      </div>
    </section>
  );
}
