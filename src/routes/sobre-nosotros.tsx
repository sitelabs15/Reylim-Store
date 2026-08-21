import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Sparkles, Users, Award } from "lucide-react";
import community from "@/assets/community.jpg";
import velcro from "@/assets/velcro-system.jpg";

export const Route = createFileRoute("/sobre-nosotros")({
  head: () => ({
    meta: [
      { title: "Sobre Nosotros — Reylim | Nuestra historia" },
      { name: "description", content: "Reylim nace en México con una misión: vestir con propósito. Conocé nuestra historia, valores e impacto social." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <section className="relative overflow-hidden bg-secondary text-secondary-foreground py-24 md:py-32">
        <div className="absolute inset-0">
          <img src={community} alt="" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/70 to-secondary" />
        </div>
        <div className="relative container mx-auto px-4 text-center max-w-3xl">
          <p className="text-xs font-semibold tracking-widest text-primary mb-3">NUESTRA HISTORIA</p>
          <h1 className="font-display text-5xl md:text-7xl leading-[0.9] mb-6">
            Más que ropa.<br/><span className="text-primary">Una intención.</span>
          </h1>
          <p className="text-lg text-secondary-foreground/80 max-w-xl mx-auto">
            Nacimos en CDMX en 2021 con una idea simple: que cada prenda cuente una historia y deje huella.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="aspect-square rounded-3xl overflow-hidden">
          <img src={velcro} alt="Sistema modular" className="w-full h-full object-cover" loading="lazy" />
        </div>
        <div>
          <h2 className="font-display text-4xl md:text-5xl mb-4">Diseño con propósito.</h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            Reylim combina la comodidad del streetwear con la versatilidad de un sistema modular único. Cada playera, hoodie y mochila está hecha para acompañarte en tu día a día — y para evolucionar contigo.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Trabajamos con talleres mexicanos, telas premium y procesos responsables. Lo que ves es lo que somos: identidad, calidad y propósito.
          </p>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold tracking-widest text-muted-foreground mb-2">VALORES</p>
            <h2 className="font-display text-4xl md:text-5xl">Lo que nos mueve</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-5">
            {[
              { Icon: Sparkles, t: "Expresión", d: "Tu estilo, tus reglas." },
              { Icon: Users, t: "Comunidad", d: "Somos squad antes que marca." },
              { Icon: Award, t: "Calidad", d: "Premium en cada detalle." },
              { Icon: Heart, t: "Impacto", d: "Vestir es transformar." },
            ].map(({ Icon, t, d }) => (
              <div key={t} className="p-6 rounded-2xl bg-background border border-border text-center tilt-card">
                <div className="grid place-items-center size-14 mx-auto rounded-2xl bg-primary text-primary-foreground mb-4">
                  <Icon className="size-6" />
                </div>
                <h3 className="font-display text-xl mb-1">{t}</h3>
                <p className="text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="font-display text-4xl md:text-5xl mb-4">Ya sos parte.</h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">Únete a una comunidad que viste con propósito.</p>
        <Link to="/productos" className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-8 py-4 rounded-lg hover:shadow-glow transition-all">
          Comprar ahora
        </Link>
      </section>
    </>
  );
}
