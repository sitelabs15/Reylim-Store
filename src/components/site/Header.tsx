import { Link } from "@tanstack/react-router";
import { ShoppingBag, Menu, X, Search } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart, cart } from "@/lib/cart-store";
import { cn } from "@/lib/utils";
import { easeOutExtreme, easeInOutDramatic } from "@/lib/animations";

const nav = [
  { to: "/", label: "Inicio" },
  { to: "/productos", label: "Productos" },
  { to: "/sobre-nosotros", label: "Nosotros" },
  { to: "/faq", label: "FAQ" },
  { to: "/contacto", label: "Contacto" },
];

export function Header() {
  const { items } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const count = items.reduce((s, i) => s + i.qty, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route changes
  useEffect(() => {
    setOpen(false);
  }, []);

  return (
    <>
      {/* Header entrance animation */}
      <motion.header
        id="header"
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-colors duration-500",
          scrolled
            ? "bg-background/90 backdrop-blur-xl border-b border-border/60"
            : "bg-transparent"
        )}
        initial={{ opacity: 0, y: -80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, ease: easeOutExtreme, delay: 0.5 }}
      >
        {/* Top announcement bar */}
        <motion.div
          className={cn(
            "bg-secondary text-secondary-foreground text-xs overflow-hidden transition-all duration-500",
            scrolled ? "h-0" : "h-9"
          )}
        >
          <div className="container mx-auto px-4 h-9 flex items-center justify-center gap-6">
            <span className="hidden sm:inline">🚚 Envío gratis a toda la República</span>
            <span>🔒 Pagos 100% seguros</span>
            <span className="hidden md:inline">💬 Soporte 24/7</span>
          </div>
        </motion.div>

        {/* Main bar */}
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <motion.span
              className="grid place-items-center size-8 rounded-md bg-primary text-primary-foreground font-display text-lg"
              whileHover={{ rotate: 6, scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              R
            </motion.span>
            <span className="font-display text-xl tracking-wider">REYLIM</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="link-hover text-sm font-semibold text-foreground/80 hover:text-foreground transition-colors"
                activeProps={{ className: "link-hover text-sm font-semibold text-foreground", "data-selected": "" } as Record<string, unknown>}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <motion.button
              className="p-2 rounded-lg hover:bg-foreground/8 transition-colors hidden sm:grid place-items-center"
              aria-label="Buscar"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Search className="size-4.5" />
            </motion.button>

            <motion.button
              onClick={() => cart.setOpen(true)}
              className="relative p-2 rounded-lg hover:bg-foreground/8 transition-colors"
              aria-label="Carrito"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ShoppingBag className="size-4.5" />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key="count"
                    className="absolute -top-0.5 -right-0.5 grid place-items-center size-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <motion.button
              className="lg:hidden p-2 -mr-2"
              onClick={() => setOpen(!open)}
              aria-label="Menú"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "close" : "open"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {open ? <X className="size-5" /> : <Menu className="size-5" />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu — fullscreen overlay with clip-path animation */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-secondary text-secondary-foreground flex flex-col pt-28 px-6 pb-10 lg:hidden"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.55, ease: easeInOutDramatic }}
          >
            <nav className="flex flex-col gap-1">
              {nav.map((n, i) => (
                <motion.div
                  key={n.to}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to={n.to}
                    onClick={() => setOpen(false)}
                    className="block py-4 font-display text-4xl tracking-wider border-b border-white/10 hover:text-primary transition-colors"
                    activeOptions={{ exact: n.to === "/" }}
                  >
                    {n.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              className="mt-auto flex gap-4 text-sm text-secondary-foreground/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <span>contacto@reylim.com.mx</span>
              <span>CDMX, MX</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer so content doesn't go under fixed header */}
      <div className="h-[calc(2.25rem+3.5rem)]" aria-hidden="true" />
    </>
  );
}
