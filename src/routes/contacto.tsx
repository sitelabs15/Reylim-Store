import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MessageCircle, MapPin, Send, Check } from "lucide-react";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto — Reylim" },
      { name: "description", content: "Hablemos. Escribinos por email, WhatsApp o llená nuestro formulario y te contestamos rápido." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <section className="bg-surface border-b border-border">
        <div className="container mx-auto px-4 py-16 text-center">
          <p className="text-xs font-semibold tracking-widest text-muted-foreground mb-2">CONTACTO</p>
          <h1 className="font-display text-5xl md:text-6xl">Hablemos.</h1>
          <p className="mt-3 text-muted-foreground max-w-md mx-auto">Estamos para ayudarte. Te respondemos en menos de 24 horas.</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 grid md:grid-cols-3 gap-8 max-w-5xl">
        {[
          { Icon: Mail, t: "Email", d: "contacto@reylim.com.mx", href: "mailto:contacto@reylim.com.mx" },
          { Icon: MessageCircle, t: "WhatsApp", d: "+52 55 1234 5678", href: "https://wa.me/525512345678" },
          { Icon: MapPin, t: "Ubicación", d: "CDMX, México", href: "#" },
        ].map(({ Icon, t, d, href }) => (
          <a key={t} href={href} className="p-6 rounded-2xl border border-border bg-surface hover:border-foreground transition-colors text-center tilt-card">
            <div className="grid place-items-center size-14 mx-auto rounded-2xl bg-primary text-primary-foreground mb-4">
              <Icon className="size-6" />
            </div>
            <p className="font-display text-xl mb-1">{t}</p>
            <p className="text-sm text-muted-foreground">{d}</p>
          </a>
        ))}
      </section>

      <section className="container mx-auto px-4 pb-20 max-w-2xl">
        <div className="p-8 md:p-10 rounded-3xl bg-surface border border-border">
          <h2 className="font-display text-3xl mb-6">Escribinos</h2>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              setTimeout(() => setSent(false), 3000);
            }}
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium block mb-1.5">Nombre</label>
                <input required maxLength={100} className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div>
                <label className="text-sm font-medium block mb-1.5">Email</label>
                <input required type="email" maxLength={255} className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium block mb-1.5">Asunto</label>
              <input required maxLength={120} className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="text-sm font-medium block mb-1.5">Mensaje</label>
              <textarea required rows={5} maxLength={1000} className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
            </div>
            <button
              disabled={sent}
              className="w-full bg-primary text-primary-foreground font-semibold py-3.5 rounded-lg hover:shadow-glow transition-all flex items-center justify-center gap-2"
            >
              {sent ? (<><Check className="size-5" /> ¡Mensaje enviado!</>) : (<>Enviar mensaje <Send className="size-4" /></>)}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
