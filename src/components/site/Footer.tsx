import { Link } from "@tanstack/react-router";
import { Instagram, Twitter, Youtube, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { easeSnappy, easeOutQuint, staggerContainer, fadeUpVariant } from "@/lib/animations";

export function Footer() {
  const year = new Date().getFullYear().toString().slice(-2);

  return (
    <footer className="bg-secondary text-secondary-foreground mt-0">
      {/* Editorial tagline section */}
      <div className="container mx-auto px-4 pt-16 pb-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer(0.08, 0.1)}
          className="mb-6"
        >
          {/* Large editorial tagline — like reference's "Made to be worn." */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-10">
            <motion.div
              variants={fadeUpVariant}
              className="flex-1"
            >
              <p
                className="font-sans font-black tracking-tighter text-balance leading-[1]"
                style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)" }}
              >
                Vestir con intención.
              </p>
              <p
                className="font-sans font-black tracking-tighter text-balance leading-[1]"
                style={{
                  fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
                  color: "oklch(0.945 0.205 102)",
                }}
              >
                Resistir con estilo.
              </p>
            </motion.div>

            {/* Giant ©YY like reference's "©26" */}
            <motion.div
              variants={fadeUpVariant}
              className="text-right"
            >
              <p
                className="font-sans font-black tracking-tighter leading-[1]"
                style={{
                  fontSize: "clamp(6rem, 20vw, 15rem)",
                  color: "oklch(1 0 0 / 0.08)",
                  lineHeight: "0.85",
                }}
              >
                ©{year}
              </p>
            </motion.div>
          </div>

          {/* Descriptive paragraph */}
          <motion.p
            variants={fadeUpVariant}
            className="max-w-[52ch] text-secondary-foreground/70 text-base md:text-xl tracking-tight leading-relaxed mt-8 md:mt-16"
          >
            Streetwear modular hecho en México con propósito social. Cada compra deja huella.
          </motion.p>
        </motion.div>

        {/* Editorial 2px separator line */}
        <motion.hr
          className="border-none bg-secondary-foreground/20 mb-10"
          style={{ height: "2px" }}
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.1, ease: easeOutQuint }}
        />

        {/* 16-column grid footer links */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-16 gap-y-10 gap-x-6 font-semibold text-sm"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer(0.06, 0.1)}
        >
          {/* Brand col */}
          <motion.div variants={fadeUpVariant} className="md:col-span-4 order-last md:order-first">
            <div className="flex items-center gap-2 mb-4">
              <span className="grid place-items-center size-8 rounded-md bg-primary text-primary-foreground font-display text-lg">R</span>
              <span className="font-display text-xl tracking-wider">REYLIM</span>
            </div>
            <p className="text-secondary-foreground/60 text-sm font-normal max-w-xs leading-relaxed mb-5">
              Dress with intention. Streetwear modular hecho en México.
            </p>
            <p className="text-secondary-foreground/50 text-xs">
              Todos los derechos reservados © {new Date().getFullYear()}
            </p>
          </motion.div>

          {/* Address */}
          <motion.div variants={fadeUpVariant} className="md:col-span-3 font-normal text-secondary-foreground/70">
            <Mail className="size-4 mb-3 opacity-50" />
            <p className="mb-1">contacto@reylim.com.mx</p>
            <div className="flex items-center gap-1.5 mt-3">
              <MapPin className="size-4 opacity-50 shrink-0" />
              <p>Ciudad de México, MX</p>
            </div>
          </motion.div>

          {/* Privacy placeholder */}
          <motion.div variants={fadeUpVariant} className="md:col-span-4">
            <a href="#" className="link-hover max-w-fit text-secondary-foreground/60 hover:text-secondary-foreground transition-colors">
              Aviso de Privacidad
            </a>
          </motion.div>

          {/* Links columns */}
          <motion.div variants={fadeUpVariant} className="md:col-span-5 order-first md:order-last">
            <div className="flex gap-8 md:justify-evenly">
              {/* Tienda links */}
              <div className="flex flex-col gap-3">
                <Link to="/productos" className="link-hover max-w-fit text-secondary-foreground/70 hover:text-secondary-foreground transition-colors">Hoodies</Link>
                <Link to="/productos" className="link-hover max-w-fit text-secondary-foreground/70 hover:text-secondary-foreground transition-colors">Mochilas</Link>
                <Link to="/productos" className="link-hover max-w-fit text-secondary-foreground/70 hover:text-secondary-foreground transition-colors">Parches</Link>
                <Link to="/productos" className="link-hover max-w-fit text-secondary-foreground/70 hover:text-secondary-foreground transition-colors">Todo</Link>
              </div>

              {/* Compañía links */}
              <div className="flex flex-col gap-3">
                <Link to="/sobre-nosotros" className="link-hover max-w-fit text-secondary-foreground/70 hover:text-secondary-foreground transition-colors">Nosotros</Link>
                <Link to="/faq" className="link-hover max-w-fit text-secondary-foreground/70 hover:text-secondary-foreground transition-colors">FAQ</Link>
                <Link to="/contacto" className="link-hover max-w-fit text-secondary-foreground/70 hover:text-secondary-foreground transition-colors">Contacto</Link>
                <a href="#" className="link-hover max-w-fit text-secondary-foreground/70 hover:text-secondary-foreground transition-colors">Devoluciones</a>
              </div>

              {/* Social links */}
              <div className="flex flex-col gap-3">
                {[
                  { icon: Instagram, label: "Instagram", href: "#" },
                  { icon: Twitter, label: "Twitter", href: "#" },
                  { icon: Youtube, label: "YouTube", href: "#" },
                ].map(({ icon: Icon, label, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    className="link-hover max-w-fit text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                    whileHover={{ x: 3 }}
                    transition={{ duration: 0.2, ease: easeSnappy }}
                  >
                    {label}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}
