import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Truck, Shield, Zap, Heart, Star, Sparkles } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroImg from "@/assets/hero-main.jpg";
import velcroImg from "@/assets/velcro-system.jpg";
import communityImg from "@/assets/community.jpg";
import ugc1 from "@/assets/ugc-1.jpg";
import ugc2 from "@/assets/ugc-2.jpg";
import ugc3 from "@/assets/ugc-3.jpg";
import ugc4 from "@/assets/ugc-4.jpg";
import { products, categories } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import {
  easeSnappy, easeOutQuint, easeInOutExpo,
  fadeUpVariant, staggerContainer, lineReveal
} from "@/lib/animations";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Reylim — Dress With Intention | Streetwear Modular" },
      { name: "description", content: "Tienda oficial Reylim. Streetwear premium, mochilas modulares con velcro y parches personalizables. Hecho en México." },
    ],
  }),
  component: Home,
});

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <motion.p
      className="text-[11px] font-bold tracking-[0.18em] uppercase text-muted-foreground mb-2"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: easeSnappy }}
    >
      {children}
    </motion.p>
  );
}

function AnimatedLine() {
  return (
    <motion.div
      className="h-[5px] w-full bg-current mb-6"
      variants={lineReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    />
  );
}

function Home() {
  const bestsellers = products.filter((p) => p.bestseller);
  const ugc = [ugc1, ugc2, ugc3, ugc4, ugc1, ugc2];

  // Parallax for community section
  const communityRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: communityScroll } = useScroll({ target: communityRef, offset: ["start end", "end start"] });
  const communityY = useTransform(communityScroll, [0, 1], ["-8%", "8%"]);

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-background pt-6 pb-0">
        <div className="px-4 lg:px-6">
          {/* Wordmark */}
          <motion.div
            className="mb-6 mt-10"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: easeOutQuint, delay: 0.1 }}
          >
            <h1
              className="font-display w-full leading-[0.88] tracking-tight"
              style={{ fontSize: "clamp(4rem, 12vw, 11rem)" }}
            >
              REYLIM
            </h1>
          </motion.div>

          {/* 5px editorial line */}
          <motion.div
            className="h-[5px] w-full bg-foreground mb-6"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            style={{ originX: 0 }}
            transition={{ duration: 1.2, ease: easeOutQuint, delay: 0.3 }}
          />

          {/* Hero grid — 16-col editorial layout */}
          <motion.div
            className="mb-10 grid grid-cols-8 md:grid-cols-16 gap-x-6 gap-y-6 text-xs font-bold"
            initial="hidden"
            animate="visible"
            variants={staggerContainer(0.08, 0.5)}
          >
            {/* Left: tagline */}
            <motion.div variants={fadeUpVariant} className="col-span-3 md:col-span-4">
              <p className="uppercase tracking-widest text-[11px]">Dress With Intention.</p>
            </motion.div>

            {/* Center: description */}
            <motion.div variants={fadeUpVariant} className="col-span-5 md:col-span-8">
              <p className="text-sm font-normal leading-relaxed tracking-tight text-muted-foreground md:max-w-[60%]">
                Streetwear modular hecho en México. Personalizá tu mochila, vestí tu causa. Drop 24 disponible ahora.
              </p>
            </motion.div>

            {/* Right: links */}
            <motion.div variants={fadeUpVariant} className="col-span-3 md:col-span-3 flex flex-col justify-between">
              <Link to="/productos" className="link-hover max-w-fit uppercase text-[11px] tracking-widest">
                Shop Now
              </Link>
              <Link to="/sobre-nosotros" className="link-hover max-w-fit uppercase text-[11px] tracking-widest hidden md:block">
                Nuestra Historia
              </Link>
            </motion.div>

            {/* Copyright */}
            <motion.div variants={fadeUpVariant} className="col-span-5 md:col-span-1 flex justify-end text-muted-foreground">
              ©{new Date().getFullYear()}
            </motion.div>
          </motion.div>
        </div>

        {/* Hero image — full width with badge overlay */}
        <motion.div
          className="relative overflow-hidden"
          style={{ height: "65vh", minHeight: 400 }}
          initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.1, ease: easeOutQuint, delay: 0.6 }}
        >
          <img
            src={heroImg}
            alt="Reylim hero"
            className="w-full h-full object-cover"
            style={{ objectPosition: "center 30%" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent" />

          {/* Stats overlay */}
          <div className="absolute bottom-6 left-4 lg:left-6 flex items-center gap-6 text-white">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="size-3 fill-primary text-primary" />)}
              <span className="ml-1 text-sm font-bold">4.9</span>
            </div>
            <span className="text-sm font-medium opacity-80">+12,000 clientes</span>
          </div>

          {/* New drop badge */}
          <motion.div
            className="absolute top-6 right-4 lg:right-6"
            animate={{ rotate: [0, 5, 0, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-[11px] font-bold tracking-widest uppercase">
              <Sparkles className="size-3" /> Drop 24
            </span>
          </motion.div>
        </motion.div>

        {/* Marquee */}
        <div className="bg-primary text-primary-foreground py-3 overflow-hidden">
          <div className="ticker-track gap-12 font-display text-xl tracking-wider">
            {[...Array(2)].map((_, k) => (
              <div key={k} className="flex gap-12 px-6">
                {["FREE SHIPPING +$999", "★", "MADE IN MÉXICO", "★", "MODULAR SYSTEM", "★", "DRESS WITH INTENTION", "★", "ENVÍO 24-48H", "★"].map((t, i) => (
                  <span key={i}>{t}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORÍAS ── */}
      <section className="px-4 lg:px-6 py-20">
        <AnimatedLine />
        <div className="flex items-end justify-between mb-10">
          <div>
            <SectionLabel>Explorá</SectionLabel>
            <motion.h2
              className="font-display text-4xl md:text-5xl"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: easeSnappy }}
            >
              Categorías
            </motion.h2>
          </div>
          <Link to="/productos" className="link-hover text-sm font-semibold hidden sm:flex items-center gap-1">
            Ver todo <ArrowRight className="size-4" />
          </Link>
        </div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-5 gap-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer(0.1, 0.1)}
        >
          {categories.map((cat) => {
            const sample = products.find((p) => p.category === cat.slug);
            return (
              <motion.div key={cat.slug} variants={fadeUpVariant}>
                <Link
                  to="/productos"
                  className="group relative aspect-square block rounded-lg overflow-hidden bg-surface"
                >
                  {sample && (
                    <motion.img
                      src={sample.image}
                      alt={cat.name}
                      className="absolute inset-0 w-full h-full object-cover"
                      loading="lazy"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.7, ease: easeSnappy }}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <p className="font-display text-xl">{cat.name}</p>
                    <p className="text-[11px] opacity-70">{cat.count} productos</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* ── MODULAR SYSTEM ── */}
      <section className="bg-secondary text-secondary-foreground py-20 md:py-28 overflow-hidden">
        <div className="px-4 lg:px-6">
          <AnimatedLine />
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image with parallax */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: easeOutQuint }}
            >
              <div className="aspect-square rounded-2xl overflow-hidden">
                <motion.img
                  src={velcroImg}
                  alt="Sistema velcro modular"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.8, ease: easeSnappy }}
                />
              </div>
              <motion.div
                className="absolute -bottom-4 -right-4 size-28 rounded-xl bg-primary text-primary-foreground p-4 grid place-items-center text-center font-display shadow-glow"
                animate={{ rotate: [6, 9, 6] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-xs leading-tight">SISTEMA<br />MODULAR<br />R1</span>
              </motion.div>
            </motion.div>

            {/* Text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={staggerContainer(0.1, 0.2)}
            >
              <motion.span variants={fadeUpVariant} className="inline-block px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary text-xs font-bold mb-4 uppercase tracking-widest">
                Modular System
              </motion.span>
              <motion.h2 variants={fadeUpVariant} className="font-display text-5xl md:text-6xl leading-[0.9] mb-5">
                Una mochila.<br />
                <span className="text-primary">Mil personalidades.</span>
              </motion.h2>
              <motion.p variants={fadeUpVariant} className="text-secondary-foreground/70 text-base mb-8 max-w-md leading-relaxed">
                Sistema MOLLE + velcro patentado. Cambia tu look en segundos: añade parches, accesorios o módulos según el día.
              </motion.p>

              <motion.div variants={fadeUpVariant} className="grid grid-cols-3 gap-4 mb-8">
                {[{ n: "1", t: "Elegí tu base" }, { n: "2", t: "Sumá parches" }, { n: "3", t: "Listo" }].map((s) => (
                  <div key={s.n} className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="font-display text-3xl text-primary">{s.n}</div>
                    <p className="text-xs mt-1 text-secondary-foreground/70">{s.t}</p>
                  </div>
                ))}
              </motion.div>

              <motion.div variants={fadeUpVariant}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-block"
                >
                  <Link
                    to="/productos"
                    className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-7 py-3.5 rounded-lg hover:shadow-glow transition-all"
                  >
                    Construí la tuya <ArrowRight className="size-4" />
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── BESTSELLERS ── */}
      <section className="px-4 lg:px-6 py-20">
        <AnimatedLine />
        <div className="flex items-end justify-between mb-10">
          <div>
            <SectionLabel>Lo Más Deseado</SectionLabel>
            <motion.h2
              className="font-display text-4xl md:text-5xl"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: easeSnappy }}
            >
              Bestsellers
            </motion.h2>
          </div>
        </div>
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer(0.12, 0.1)}
        >
          {bestsellers.map((p) => <ProductCard key={p.id} product={p} />)}
        </motion.div>
      </section>

      {/* ── BENEFICIOS ── */}
      <section className="px-4 lg:px-6 pb-20">
        <motion.div
          className="grid md:grid-cols-4 gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer(0.1, 0)}
        >
          {[
            { Icon: Truck, t: "Envío gratis", d: "En compras +$999" },
            { Icon: Shield, t: "Pago seguro", d: "Encriptación SSL" },
            { Icon: Zap, t: "Envío express", d: "24-48 horas" },
            { Icon: Heart, t: "Hecho con causa", d: "20% a fundaciones" },
          ].map(({ Icon, t, d }) => (
            <motion.div
              key={t}
              variants={fadeUpVariant}
              className="p-5 rounded-xl border border-border bg-surface flex items-center gap-3"
              whileHover={{ y: -3, boxShadow: "0 12px 32px -8px oklch(0 0 0 / 0.10)" }}
              transition={{ duration: 0.3, ease: easeSnappy }}
            >
              <div className="grid place-items-center size-10 rounded-lg bg-primary/15 text-primary shrink-0">
                <Icon className="size-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">{t}</p>
                <p className="text-xs text-muted-foreground">{d}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── UGC ── */}
      <section className="px-4 lg:px-6 pb-20">
        <AnimatedLine />
        <div className="text-center mb-10">
          <SectionLabel>@REYLIM.MX</SectionLabel>
          <motion.h2
            className="font-display text-4xl md:text-5xl"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: easeSnappy }}
          >
            La comunidad lo lleva
          </motion.h2>
        </div>
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer(0.07, 0)}
        >
          {ugc.map((src, i) => (
            <motion.a
              key={i}
              href="#"
              className="group relative aspect-square overflow-hidden rounded-lg bg-muted"
              variants={fadeUpVariant}
            >
              <motion.img
                src={src}
                alt={`UGC ${i}`}
                className="w-full h-full object-cover"
                loading="lazy"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.7, ease: easeSnappy }}
              />
              <motion.div
                className="absolute inset-0 bg-black/0 grid place-items-center"
                whileHover={{ backgroundColor: "rgba(0,0,0,0.28)" }}
                transition={{ duration: 0.3 }}
              >
                <Heart className="size-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            </motion.a>
          ))}
        </motion.div>
      </section>

      {/* ── IMPACTO SOCIAL ── */}
      <section className="relative overflow-hidden" ref={communityRef}>
        <div className="absolute inset-0">
          <motion.img
            src={communityImg}
            alt="Comunidad Reylim"
            className="w-full h-full object-cover"
            loading="lazy"
            style={{ y: communityY }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 to-secondary/60" />
        </div>
        <div className="relative px-4 lg:px-6 py-24 text-secondary-foreground">
          <AnimatedLine />
          <motion.div
            className="max-w-2xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer(0.1, 0.1)}
          >
            <motion.span variants={fadeUpVariant} className="inline-block px-3 py-1 rounded-full bg-destructive/20 border border-destructive/40 text-destructive text-xs font-bold mb-4 uppercase tracking-widest">
              Impacto Social
            </motion.span>
            <motion.h2 variants={fadeUpVariant} className="font-display text-5xl md:text-6xl leading-[0.9] mb-5">
              Vestir es<br /><span className="text-primary">resistir.</span>
            </motion.h2>
            <motion.p variants={fadeUpVariant} className="text-lg text-secondary-foreground/80 mb-8 max-w-lg leading-relaxed">
              El 20% de cada producto Cause se dona a fundaciones que apoyan causas sociales en México. Tu compra deja huella.
            </motion.p>
            <motion.div variants={fadeUpVariant} className="grid grid-cols-3 gap-4 mb-8 max-w-sm">
              {[{ n: "+$2M", t: "donados" }, { n: "12", t: "fundaciones" }, { n: "8K+", t: "vidas" }].map((s) => (
                <div key={s.t}>
                  <div className="font-display text-4xl text-primary">{s.n}</div>
                  <p className="text-xs text-secondary-foreground/60">{s.t}</p>
                </div>
              ))}
            </motion.div>
            <motion.div variants={fadeUpVariant}>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} className="inline-block">
                <Link to="/sobre-nosotros" className="inline-flex items-center gap-2 border border-white/20 px-6 py-3 rounded-lg hover:bg-white/5 transition-all">
                  Conocé las causas <ArrowRight className="size-4" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="px-4 lg:px-6 py-20">
        <AnimatedLine />
        <div className="text-center mb-12">
          <SectionLabel>Real Talk</SectionLabel>
          <motion.h2
            className="font-display text-4xl md:text-5xl"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: easeSnappy }}
          >
            Lo que dicen
          </motion.h2>
        </div>
        <motion.div
          className="grid md:grid-cols-3 gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer(0.12, 0.1)}
        >
          {[
            { n: "Andrés M.", c: "CDMX", t: "La mejor mochila que he tenido. La calidad es brutal y poder cambiar los parches está increíble." },
            { n: "Sofía R.", c: "Guadalajara", t: "El hoodie es comodísimo y la tela es premium. Ya pedí mi tercer producto, soy fan." },
            { n: "Luis P.", c: "Monterrey", t: "Saber que parte va a fundaciones me hace querer comprar más. Diseño + propósito = top." },
          ].map((r, i) => (
            <motion.div
              key={i}
              variants={fadeUpVariant}
              className="p-6 rounded-xl border border-border bg-surface"
              whileHover={{ y: -4, boxShadow: "0 16px 40px -12px oklch(0 0 0 / 0.10)" }}
              transition={{ duration: 0.3, ease: easeSnappy }}
            >
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, k) => <Star key={k} className="size-4 fill-primary text-primary" />)}
              </div>
              <p className="text-sm leading-relaxed mb-4">"{r.t}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="size-9 rounded-full bg-primary text-primary-foreground grid place-items-center font-display text-lg">
                  {r.n[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold">{r.n}</p>
                  <p className="text-xs text-muted-foreground">{r.c}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="px-4 lg:px-6 pb-20">
        <motion.div
          className="relative overflow-hidden rounded-2xl bg-primary text-primary-foreground p-10 md:p-14"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: easeOutQuint }}
        >
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display text-4xl md:text-5xl leading-tight mb-3">Sumate al squad.</h3>
              <p className="text-primary-foreground/80 max-w-md">
                Suscribite y obtené <strong>10% OFF</strong> en tu primera compra + acceso anticipado a drops.
              </p>
            </div>
            <form className="flex flex-col sm:flex-row gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 px-5 py-3.5 rounded-lg bg-white/95 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                required
              />
              <motion.button
                className="bg-secondary text-secondary-foreground font-semibold px-6 py-3.5 rounded-lg hover:bg-secondary/90 transition-all text-sm"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                Suscribirme
              </motion.button>
            </form>
          </div>
          <div className="absolute -right-20 -bottom-20 size-72 rounded-full bg-secondary/10 pointer-events-none" />
        </motion.div>
      </section>
    </>
  );
}
