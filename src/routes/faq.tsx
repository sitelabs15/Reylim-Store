import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Preguntas Frecuentes — Reylim" },
      { name: "description", content: "Resolvemos tus dudas sobre envíos, pagos, devoluciones y personalización en Reylim." },
    ],
  }),
  component: FAQ,
});

const sections = [
  {
    title: "Envíos",
    items: [
      { q: "¿Cuánto tarda mi pedido?", a: "Procesamos en 24-48h y entregamos en 2-5 días hábiles a toda la República Mexicana." },
      { q: "¿Cuánto cuesta el envío?", a: "$99 a toda la República. Gratis en compras mayores a $999." },
      { q: "¿Puedo rastrear mi pedido?", a: "Sí, te enviamos un número de guía por email apenas sale del almacén." },
    ],
  },
  {
    title: "Pagos",
    items: [
      { q: "¿Qué métodos de pago aceptan?", a: "Visa, MasterCard, Mercado Pago, transferencia bancaria y depósito en OXXO." },
      { q: "¿Manejan meses sin intereses?", a: "Sí, hasta 6 MSI con tarjetas participantes en compras mayores a $1,500." },
      { q: "¿Es seguro pagar en su sitio?", a: "Totalmente. Usamos encriptación SSL y nunca almacenamos datos de tu tarjeta." },
    ],
  },
  {
    title: "Devoluciones",
    items: [
      { q: "¿Puedo devolver mi compra?", a: "Sí, tienes 30 días desde la entrega para devolver cualquier producto sin uso, con etiqueta y empaque original." },
      { q: "¿Hay cambios de talla?", a: "Sí, gestionamos cambios sin costo dentro de los primeros 15 días." },
    ],
  },
  {
    title: "Personalización",
    items: [
      { q: "¿Cómo funcionan los parches modulares?", a: "Cada mochila incluye paneles velcro y MOLLE. Solo presiona el parche en el panel y listo. Puedes cambiarlos infinitas veces." },
      { q: "¿Los parches son resistentes?", a: "Sí, son bordados con velcro de alta densidad, resisten lluvia y uso intensivo." },
      { q: "¿Puedo personalizar con mi diseño?", a: "Por ahora no, pero estamos trabajando en ello. Suscríbete al newsletter para enterarte primero." },
    ],
  },
];

function Item({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border">
      <button
        onClick={() => setOpen(!open)}
        className="w-full py-5 flex items-center justify-between text-left gap-4"
      >
        <span className="font-medium">{q}</span>
        <ChevronDown className={cn("size-5 shrink-0 transition-transform", open && "rotate-180")} />
      </button>
      <div className={cn("overflow-hidden transition-all", open ? "max-h-40 pb-5" : "max-h-0")}>
        <p className="text-muted-foreground leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

function FAQ() {
  return (
    <>
      <section className="bg-surface border-b border-border">
        <div className="container mx-auto px-4 py-16 text-center">
          <p className="text-xs font-semibold tracking-widest text-muted-foreground mb-2">SOPORTE</p>
          <h1 className="font-display text-5xl md:text-6xl">Preguntas Frecuentes</h1>
          <p className="mt-3 text-muted-foreground">Todo lo que necesitas saber, en un solo lugar.</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 max-w-3xl">
        {sections.map((s) => (
          <div key={s.title} className="mb-10">
            <h2 className="font-display text-2xl mb-2">{s.title}</h2>
            <div>
              {s.items.map((item) => <Item key={item.q} {...item} />)}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
