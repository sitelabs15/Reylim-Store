import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart, cart } from "@/lib/cart-store";
import { formatMXN } from "@/lib/products";
import { cn } from "@/lib/utils";

export function CartDrawer() {
  const { items, open } = useCart();
  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);
  const freeShip = subtotal >= 999;
  const remaining = Math.max(0, 999 - subtotal);

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] transition-opacity",
          open ? "opacity-100" : "opacity-0 pointer-events-none",
        )}
        onClick={() => cart.setOpen(false)}
      />
      <aside
        className={cn(
          "fixed top-0 right-0 h-full w-full sm:w-[440px] bg-background z-[70] shadow-2xl flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h3 className="font-display text-2xl">Tu Carrito</h3>
          <button onClick={() => cart.setOpen(false)} className="p-2 hover:bg-muted rounded-lg" aria-label="Cerrar">
            <X className="size-5" />
          </button>
        </div>

        {/* Free shipping bar */}
        <div className="px-5 py-3 bg-muted/50 border-b border-border">
          {freeShip ? (
            <p className="text-sm font-medium text-foreground">🎉 ¡Envío gratis desbloqueado!</p>
          ) : (
            <>
              <p className="text-xs text-muted-foreground mb-1.5">
                Te faltan <span className="font-semibold text-foreground">{formatMXN(remaining)}</span> para envío gratis
              </p>
              <div className="h-1.5 bg-border rounded-full overflow-hidden">
                <div className="h-full bg-primary transition-all" style={{ width: `${Math.min(100, (subtotal / 999) * 100)}%` }} />
              </div>
            </>
          )}
        </div>

        {items.length === 0 ? (
          <div className="flex-1 grid place-items-center text-center px-6">
            <div>
              <ShoppingBag className="size-14 mx-auto text-muted-foreground mb-4" />
              <p className="font-medium mb-1">Tu carrito está vacío</p>
              <p className="text-sm text-muted-foreground">Empieza a llenarlo con buenas vibras.</p>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex gap-3 group">
                <div className="size-20 rounded-lg overflow-hidden bg-muted shrink-0">
                  <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{item.product.name}</p>
                  <p className="text-xs text-muted-foreground mb-2">Talla: {item.size}</p>
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center border border-border rounded-md">
                      <button onClick={() => cart.setQty(item.id, item.qty - 1)} className="p-1.5 hover:bg-muted" aria-label="-">
                        <Minus className="size-3" />
                      </button>
                      <span className="px-3 text-sm font-medium">{item.qty}</span>
                      <button onClick={() => cart.setQty(item.id, item.qty + 1)} className="p-1.5 hover:bg-muted" aria-label="+">
                        <Plus className="size-3" />
                      </button>
                    </div>
                    <span className="font-semibold">{formatMXN(item.product.price * item.qty)}</span>
                  </div>
                </div>
                <button onClick={() => cart.remove(item.id)} className="p-1 self-start opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-opacity" aria-label="Eliminar">
                  <Trash2 className="size-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {items.length > 0 && (
          <div className="border-t border-border p-5 space-y-4 bg-surface">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-semibold">{formatMXN(subtotal)}</span>
            </div>
            <button className="w-full bg-primary text-primary-foreground font-semibold py-3.5 rounded-lg hover:bg-primary/90 transition-all hover:shadow-glow flex items-center justify-center gap-2 group">
              Finalizar compra
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="text-[11px] text-center text-muted-foreground">
              Envíos a toda la República 🇲🇽 · Pago seguro
            </p>
          </div>
        )}
      </aside>
    </>
  );
}
