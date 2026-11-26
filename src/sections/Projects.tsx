import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@/lib/data';

export function Projects() {
  return (
    <section id="proyectos" className="border-t border-border bg-card/40">
      <div className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-primary">proyectos</p>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Trabajo reciente</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Proyectos propios donde experimento con IA, 3D y nuevas formas de contar historias en la web.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PROJECTS.map((p) => {
            const inner = (
              <>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-bold group-hover:text-primary">{p.nombre}</h3>
                  {p.repoUrl && (
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                      aria-hidden
                    />
                  )}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{p.descripcion}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border bg-secondary/60 px-2.5 py-0.5 font-mono text-xs text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </>
            );

            const cls =
              'group block rounded-2xl border border-border bg-background/60 p-6 transition-colors duration-200 hover:border-primary/50 hover:bg-accent/40';

            return p.repoUrl ? (
              <a key={p.id} href={p.repoUrl} target="_blank" rel="noopener noreferrer" className={cls}>
                {inner}
              </a>
            ) : (
              <article key={p.id} className={cls}>
                {inner}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
