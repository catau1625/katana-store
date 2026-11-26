import { ArrowRight, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GITHUB_URL } from '@/lib/data';

export function Hero() {
  return (
    <section id="inicio" className="bg-katana-sheen relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.35em] text-primary">
          desarrollo web · chile
        </p>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
          Tu presencia online,
          <br />
          con <span className="text-primary">filo de katana</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          Diseño y desarrollo de páginas web, aplicaciones a medida y mantenimiento continuo.
          Precios claros, sin letra chica: arma tu pedido y solicita tu cotización en minutos.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button size="lg" asChild>
            <a href="#servicios">
              Ver servicios
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" aria-hidden />
              GitHub
            </a>
          </Button>
        </div>

        <div className="mt-14 grid grid-cols-3 gap-4 border-t border-border pt-8 sm:max-w-lg">
          {[
            { valor: '3', label: 'servicios' },
            { valor: '3', label: 'proyectos destacados' },
            { valor: '24h', label: 'respuesta a cotizaciones' },
          ].map((s) => (
            <div key={s.label}>
              <p className="font-mono text-2xl font-semibold text-primary">{s.valor}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
