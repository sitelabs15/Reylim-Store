import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { products, categories } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { cn } from "@/lib/utils";
import { easeSnappy, staggerContainer, fadeUpVariant } from "@/lib/animations";

export const Route = createFileRoute("/productos")({
  head: () => ({
    meta: [
      { title: "Productos — Reylim | Streetwear & Mochilas Modulares" },
      { name: "description", content: "Explorá la colección completa Reylim: hoodies, playeras, mochilas modulares, gorras y parches personalizables." },
    ],
  }),
  component: Catalog,
});

function Catalog() {
  const [cat, setCat] = useState<string | null>(null);
  const [sort, setSort] = useState("featured");

  let list = cat ? products.filter((p) => p.category === cat) : products;
  if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);

  return (
    <>
      {/* Page header */}
      <section className="bg-surface border-b border-border">
        <div className="px-4 lg:px-6 py-12 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easeSnappy }}
          >
            <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-muted-foreground mb-2">
              Shop The Collection
            </p>
          </motion.div>
          <motion.h1
            className="font-display text-5xl md:text-6xl"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeSnappy, delay: 0.05 }}
          >
            Productos
          </motion.h1>
          <motion.p
            className="mt-3 text-muted-foreground max-w-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {list.length} piezas listas para vestirte con intención.
          </motion.p>
        </div>
      </section>

      <section className="px-4 lg:px-6 py-10">
        {/* Filters */}
        <motion.div
          className="flex flex-wrap items-center gap-3 mb-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeSnappy, delay: 0.1 }}
        >
          <motion.button
            onClick={() => setCat(null)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-semibold border transition-all",
              cat === null ? "bg-foreground text-background border-foreground" : "border-border hover:border-foreground"
            )}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Todo
          </motion.button>
          {categories.map((c) => (
            <motion.button
              key={c.slug}
              onClick={() => setCat(c.slug)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-semibold border transition-all",
                cat === c.slug ? "bg-foreground text-background border-foreground" : "border-border hover:border-foreground"
              )}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {c.name}
            </motion.button>
          ))}
          <div className="ml-auto flex items-center gap-2 text-sm">
            <span className="text-muted-foreground hidden sm:inline">Ordenar:</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="featured">Destacados</option>
              <option value="low">Menor precio</option>
              <option value="high">Mayor precio</option>
            </select>
          </div>
        </motion.div>

        {/* Product grid */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5"
          initial="hidden"
          animate="visible"
          variants={staggerContainer(0.1, 0.2)}
        >
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </motion.div>
      </section>
    </>
  );
}
