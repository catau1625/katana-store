import { Github, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CONTACT_EMAIL, GITHUB_URL } from '@/lib/data';

export function Contact() {
  return (
    <section id="contacto" className="border-t border-border">
      <div className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
        <div className="bg-katana-sheen rounded-3xl border border-border p-8 sm:p-12">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-primary">contacto</p>
          <h2 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            ¿Tienes un proyecto en mente?
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Escríbeme con tu idea o solicita una cotización directa desde el carrito.
            Respondo dentro de 24 horas hábiles.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Nuevo proyecto — Katana Creaciones Web')}`}>
                <Mail className="mr-2 h-4 w-4" aria-hidden />
                {CONTACT_EMAIL}
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" aria-hidden />
                Ver código en GitHub
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
