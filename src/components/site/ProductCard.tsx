import { Link } from "@tanstack/react-router";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/lib/products";
import { formatMXN } from "@/lib/products";
import { cart } from "@/lib/cart-store";
import { fadeUpVariant, easeSnappy } from "@/lib/animations";

export function ProductCard({ product }: { product: Product }) {
  const discount = product.compareAt
    ? Math.round(((product.compareAt - product.price) / product.compareAt) * 100)
    : 0;

  return (
    <motion.div
      className="group relative"
      variants={fadeUpVariant}
      whileHover={{ y: -2, transition: { duration: 0.3, ease: easeSnappy } }}
    >
      <Link to="/productos/$slug" params={{ slug: product.slug }} className="block">
        {/* Image container — aspect 9/12 like reference */}
        <div className="relative aspect-[9/12] overflow-hidden rounded-lg bg-surface">
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            loading="lazy"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.7, ease: easeSnappy }}
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.badge && (
              <span className="px-2.5 py-1 text-[10px] font-bold bg-primary text-primary-foreground rounded tracking-wider">
                {product.badge}
              </span>
            )}
            {discount > 0 && (
              <span className="px-2.5 py-1 text-[10px] font-bold bg-destructive text-destructive-foreground rounded">
                -{discount}%
              </span>
            )}
          </div>

          {/* Wishlist button */}
          <motion.button
            className="absolute top-3 right-3 size-9 grid place-items-center rounded-full bg-background/85 backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Wishlist"
            onClick={(e) => e.preventDefault()}
            whileHover={{ scale: 1.12, backgroundColor: "oklch(1 0 0)" }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            <Heart className="size-3.5" />
          </motion.button>

          {/* Quick-add button — slides up from bottom */}
          <motion.button
            onClick={(e) => {
              e.preventDefault();
              cart.add(product, product.sizes[0], 1);
            }}
            className="absolute bottom-3 left-3 right-3 bg-foreground text-background font-semibold py-2.5 rounded-md flex items-center justify-center gap-2 text-sm opacity-0 group-hover:opacity-100"
            initial={false}
            whileHover={{ backgroundColor: "var(--color-primary)", color: "var(--color-primary-foreground)" }}
            transition={{ duration: 0.2 }}
            style={{
              transform: "translateY(8px)",
            }}
          >
            <ShoppingBag className="size-4" />
            Quick add
          </motion.button>

          {product.stock <= 5 && (
            <div className="absolute bottom-3 left-3 group-hover:opacity-0 transition-opacity">
              <span className="px-2 py-1 text-[10px] font-semibold bg-background/90 text-destructive rounded backdrop-blur">
                Últimas {product.stock}
              </span>
            </div>
          )}
        </div>

        {/* Product info */}
        <div className="pt-3">
          <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
            <Star className="size-3 fill-primary text-primary" />
            <span className="font-semibold text-foreground">{product.rating}</span>
            <span>({product.reviews})</span>
          </div>
          <h3 className="font-semibold text-sm leading-snug tracking-tight">{product.name}</h3>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="font-bold text-sm">{formatMXN(product.price)}</span>
            {product.compareAt && (
              <span className="text-xs text-muted-foreground line-through">{formatMXN(product.compareAt)}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
