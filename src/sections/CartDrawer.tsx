import { useState } from 'react';
import { Check, Copy, Mail, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { CONTACT_EMAIL } from '@/lib/data';
import { formatCLP } from '@/lib/format';
import type { Cart } from '@/hooks/useCart';

function buildOrderText(cart: Cart): string {
  const lines = cart.items.map(
    (i) => `- ${i.service.nombre} x${i.cantidad} (${formatCLP(i.subtotal)})`,
  );
  return [
    'Hola, quiero solicitar una cotización:',
    '',
    ...lines,
    '',
    `Total estimado: ${formatCLP(cart.total)}`,
    '',
    'Mi proyecto: ',
  ].join('\n');
}

export function CartDrawer({ cart }: { cart: Cart }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderText(cart));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    'Solicitud de cotización — Katana Creaciones Web',
  )}&body=${encodeURIComponent(buildOrderText(cart))}`;

  return (
    <Sheet open={cart.open} onOpenChange={cart.setOpen}>
      <SheetContent className="flex w-full flex-col sm:max-w-md" aria-label="Carrito de servicios">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-primary" aria-hidden />
            Tu pedido
          </SheetTitle>
          <SheetDescription>
            Revisa los servicios y solicita tu cotización por correo.
          </SheetDescription>
        </SheetHeader>

        {cart.items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
            <ShoppingBag className="h-10 w-10 text-muted-foreground" aria-hidden />
            <p className="text-sm text-muted-foreground">
              Tu carrito está vacío.
              <br />
              Agrega un servicio para comenzar.
            </p>
            <Button variant="outline" size="sm" onClick={() => cart.setOpen(false)}>
              Ver servicios
            </Button>
          </div>
        ) : (
          <>
            <ul className="mt-6 flex flex-1 flex-col gap-4 overflow-y-auto">
              {cart.items.map((i) => (
                <li key={i.serviceId} className="rounded-xl border border-border bg-card p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold">{i.service.nombre}</p>
                      <p className="font-mono text-xs text-muted-foreground">
                        {formatCLP(i.service.precio)} / {i.service.unidad}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => cart.remove(i.serviceId)}
                      aria-label={`Quitar ${i.service.nombre}`}
                      className="rounded-md p-1.5 text-muted-foreground transition-colors duration-150 hover:bg-destructive/15 hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-1 rounded-lg border border-border bg-secondary/40 p-0.5">
                      <button
                        type="button"
                        onClick={() => cart.setCantidad(i.serviceId, i.cantidad - 1)}
                        aria-label="Disminuir cantidad"
                        className="flex h-8 w-8 items-center justify-center rounded-md transition-colors duration-150 hover:bg-accent"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden />
                      </button>
                      <span className="w-10 text-center font-mono text-sm">
                        {i.cantidad}
                        {i.service.unidad === 'mes' && <span className="sr-only"> meses</span>}
                      </span>
                      <button
                        type="button"
                        onClick={() => cart.setCantidad(i.serviceId, i.cantidad + 1)}
                        aria-label="Aumentar cantidad"
                        className="flex h-8 w-8 items-center justify-center rounded-md transition-colors duration-150 hover:bg-accent"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden />
                      </button>
                    </div>
                    <p className="font-mono text-sm font-semibold">{formatCLP(i.subtotal)}</p>
                  </div>
                  {i.service.unidad === 'mes' && (
                    <p className="mt-1.5 text-xs text-muted-foreground">Cantidad = meses de servicio</p>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-border pt-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Total estimado</p>
                <p className="font-mono text-xl font-bold text-primary">{formatCLP(cart.total)}</p>
              </div>
              <div className="mt-4 flex flex-col gap-2">
                <Button size="lg" asChild>
                  <a href={mailtoHref}>
                    <Mail className="mr-2 h-4 w-4" aria-hidden />
                    Solicitar cotización
                  </a>
                </Button>
                <Button size="lg" variant="outline" onClick={handleCopy}>
                  {copied ? (
                    <>
                      <Check className="mr-2 h-4 w-4 text-primary" aria-hidden />
                      Resumen copiado
                    </>
                  ) : (
                    <>
                      <Copy className="mr-2 h-4 w-4" aria-hidden />
                      Copiar resumen
                    </>
                  )}
                </Button>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                El total es referencial: cada proyecto se cotiza en detalle antes de comenzar.
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
