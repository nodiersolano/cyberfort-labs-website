import { Check } from "lucide-react"

const benefits = [
  "Detectar vulnerabilidades antes que los atacantes",
  "Reducir riesgos de seguridad significativamente",
  "Automatizar monitoreo y generación de reportes",
  "Proteger datos sensibles de tu empresa",
  "Mejorar la eficiencia operativa de TI",
  "Cumplir con normativas de seguridad",
]

export function BenefitsSection() {
  return (
    <section id="beneficios" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <span className="inline-block text-sm font-medium text-primary mb-4">Beneficios</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-6 text-balance">
              Ventajas de proteger tu empresa con CyberFort Labs
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Nuestra plataforma te proporciona las herramientas necesarias para mantener tu infraestructura segura y bajo control.
            </p>

            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3 group">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mt-0.5 group-hover:bg-primary/20 transition-colors">
                    <Check className="h-3.5 w-3.5 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right content - Visual element */}
          <div className="relative">
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Circular decorations */}
              <div className="absolute inset-0 rounded-full border border-border/40" />
              <div className="absolute inset-8 rounded-full border border-border/40" />
              <div className="absolute inset-16 rounded-full border border-primary/20" />
              <div className="absolute inset-24 rounded-full bg-primary/5 border border-primary/30" />
              
              {/* Center element */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-24 w-24 rounded-2xl bg-card border border-primary/40 flex items-center justify-center shadow-2xl shadow-primary/20">
                  <div className="text-4xl font-bold text-primary">CF</div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute top-8 right-8 px-3 py-1.5 rounded-full bg-card border border-primary/30 text-sm font-medium text-foreground shadow-lg">
                +99.9% Uptime
              </div>
              <div className="absolute bottom-16 left-4 px-3 py-1.5 rounded-full bg-card border border-accent/30 text-sm font-medium text-foreground shadow-lg">
                24/7 Monitoreo
              </div>
              <div className="absolute top-1/3 left-0 px-3 py-1.5 rounded-full bg-card border border-border/40 text-sm font-medium text-foreground shadow-lg">
                0 Brechas
              </div>

              {/* Animated ring */}
              <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-ping opacity-20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
