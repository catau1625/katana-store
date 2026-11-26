import { useCallback, useEffect, useState } from 'react';
import { SERVICES, type Service } from '@/lib/data';

export interface CartItem {
  serviceId: string;
  cantidad: number;
}

const STORAGE_KEY = 'katana-cart-v1';

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    return parsed.filter((i) => SERVICES.some((s) => s.id === i.serviceId) && i.cantidad > 0);
  } catch {
    return [];
  }
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(loadCart);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // almacenamiento no disponible: el carrito vive solo en memoria
    }
  }, [items]);

  const add = useCallback((serviceId: string) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.serviceId === serviceId);
      if (existing) {
        return prev.map((i) => (i.serviceId === serviceId ? { ...i, cantidad: i.cantidad + 1 } : i));
      }
      return [...prev, { serviceId, cantidad: 1 }];
    });
    setOpen(true);
  }, []);

  const setCantidad = useCallback((serviceId: string, cantidad: number) => {
    setItems((prev) =>
      cantidad <= 0
        ? prev.filter((i) => i.serviceId !== serviceId)
        : prev.map((i) => (i.serviceId === serviceId ? { ...i, cantidad } : i)),
    );
  }, []);

  const remove = useCallback((serviceId: string) => {
    setItems((prev) => prev.filter((i) => i.serviceId !== serviceId));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const detailed = items
    .map((i) => {
      const service = SERVICES.find((s) => s.id === i.serviceId) as Service;
      return { ...i, service, subtotal: service.precio * i.cantidad };
    });

  const total = detailed.reduce((acc, i) => acc + i.subtotal, 0);
  const count = items.reduce((acc, i) => acc + i.cantidad, 0);

  return { items: detailed, add, setCantidad, remove, clear, total, count, open, setOpen };
}

export type Cart = ReturnType<typeof useCart>;
