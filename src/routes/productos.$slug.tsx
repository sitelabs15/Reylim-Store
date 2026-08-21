import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Star, Heart, Truck, Shield, RotateCcw, Plus, Minus, ChevronLeft, Check } from "lucide-react";
import { products, formatMXN } from "@/lib/products";
import { cart } from "@/lib/cart-store";
import { ProductCard } from "@/components/site/ProductCard";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/productos/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — Reylim` },
          { name: "description", content: loaderData.product.description.slice(0, 160) },
          { property: "og:image", content: loaderData.product.image },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="container mx-auto px-4 py-24 text-center">
      <h1 className="font-display text-5xl mb-4">Producto no encontrado</h1>
      <Link to="/productos" className="text-primary underline">Volver al catálogo</Link>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const [size, setSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);
  const [imgIdx, setImgIdx] = useState(0);
  const [added, setAdded] = useState(false);

  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    cart.add(product, size, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <>
      <div className="container mx-auto px-4 py-4 text-sm text-muted-foreground">
        <Link to="/productos" className="inline-flex items-center gap-1 hover:text-foreground">
          <ChevronLeft className="size-4" /> Productos
        </Link>
      </div>

      <section className="container mx-auto px-4 grid md:grid-cols-2 gap-8 lg:gap-12 pb-12">
        {/* Gallery */}
        <div className="space-y-3">
          <div className="aspect-square rounded-3xl overflow-hidden bg-surface">
            <img src={product.gallery[imgIdx]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          {product.gallery.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.gallery.map((g, i) => (
                <button
                  key={i}
                  onClick={() => setImgIdx(i)}
                  className={cn(
                    "aspect-square rounded-xl overflow-hidden border-2 transition-all",
                    imgIdx === i ? "border-primary" : "border-transparent opacity-70 hover:opacity-100",
                  )}
                >
                  <img src={g} alt="" className="w-full h-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="md:py-2">
          <div className="flex items-center gap-3 mb-3">
            {product.badge && (
              <span className="px-2.5 py-1 text-[10px] font-bold bg-primary text-primary-foreground rounded-md tracking-wider">{product.badge}</span>
            )}
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Star className="size-4 fill-primary text-primary" />
              <span className="font-medium text-foreground">{product.rating}</span>
              <span>· {product.reviews} reseñas</span>
            </div>
          </div>

          <h1 className="font-display text-4xl md:text-5xl mb-3">{product.name}</h1>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-bold">{formatMXN(product.price)}</span>
            {product.compareAt && (
              <>
                <span className="text-lg text-muted-foreground line-through">{formatMXN(product.compareAt)}</span>
                <span className="text-sm font-semibold text-destructive">
                  -{Math.round(((product.compareAt - product.price) / product.compareAt) * 100)}%
                </span>
              </>
            )}
          </div>

          <p className="text-muted-foreground leading-relaxed mb-6">{product.description}</p>

          {/* Stock urgency */}
          {product.stock <= 10 && (
            <div className="mb-5 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm font-medium flex items-center gap-2">
              🔥 ¡Solo quedan {product.stock} en stock!
            </div>
          )}

          {/* Color */}
          <div className="mb-5">
            <p className="text-sm font-medium mb-2">Color: <span className="text-muted-foreground">{product.colors[0].name}</span></p>
            <div className="flex gap-2">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  className="size-9 rounded-full border-2 border-foreground/20 hover:border-foreground transition-colors"
                  style={{ backgroundColor: c.hex }}
                  aria-label={c.name}
                />
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium">Talla</p>
              <button className="text-xs text-muted-foreground underline">Guía de tallas (cm)</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={cn(
                    "min-w-12 px-4 py-2.5 rounded-lg border text-sm font-medium transition-all",
                    size === s
                      ? "bg-foreground text-background border-foreground"
                      : "border-border hover:border-foreground",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Qty + Add */}
          <div className="flex gap-3 mb-5">
            <div className="inline-flex items-center border border-border rounded-lg">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3 hover:bg-muted rounded-l-lg" aria-label="-">
                <Minus className="size-4" />
              </button>
              <span className="px-4 font-semibold min-w-10 text-center">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="p-3 hover:bg-muted rounded-r-lg" aria-label="+">
                <Plus className="size-4" />
              </button>
            </div>
            <button
              onClick={handleAdd}
              disabled={added}
              className={cn(
                "flex-1 font-semibold py-3.5 rounded-lg transition-all flex items-center justify-center gap-2",
                added
                  ? "bg-green-500 text-white"
                  : "bg-primary text-primary-foreground hover:shadow-glow",
              )}
            >
              {added ? (<><Check className="size-5" /> ¡Agregado!</>) : "Agregar al carrito"}
            </button>
            <button className="grid place-items-center size-[52px] border border-border rounded-lg hover:border-foreground transition-colors" aria-label="Wishlist">
              <Heart className="size-5" />
            </button>
          </div>

          <button className="w-full border border-border py-3.5 rounded-lg font-semibold hover:bg-muted transition-colors mb-6">
            Comprar ahora
          </button>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 pt-6 border-t border-border">
            {[
              { Icon: Truck, t: "Envío gratis", d: "+$999" },
              { Icon: Shield, t: "Pago seguro", d: "SSL" },
              { Icon: RotateCcw, t: "Devolución", d: "30 días" },
            ].map(({ Icon, t, d }) => (
              <div key={t} className="text-center">
                <Icon className="size-5 mx-auto mb-1.5 text-primary" />
                <p className="text-xs font-semibold">{t}</p>
                <p className="text-[10px] text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="font-display text-3xl md:text-4xl mb-8">También te puede gustar</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {related.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </>
  );
}
