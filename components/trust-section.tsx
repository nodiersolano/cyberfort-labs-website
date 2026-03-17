import { Shield, Eye, Zap, Lock, Activity, Bot } from "lucide-react"

const trustFeatures = [
  {
    icon: Shield,
    title: "Enfoque proactivo",
    description: "Detectamos amenazas antes de que se conviertan en problemas reales",
  },
  {
    icon: Eye,
    title: "Detección temprana",
    description: "Identificación de vulnerabilidades en las primeras etapas",
  },
  {
    icon: Zap,
    title: "Automatización inteligente",
    description: "Procesos automatizados para una protección continua",
  },
]

const badges = [
  { icon: Lock, label: "Seguridad empresarial" },
  { icon: Activity, label: "Monitoreo 24/7" },
  { icon: Bot, label: "Automatización" },
]

export function TrustSection() {
  return (
    <section className="py-24 bg-card/30 border-y border-border/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {trustFeatures.map((feature, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-2xl bg-secondary/30 border border-border/40 hover:border-primary/30 transition-all duration-300"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Badges */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border/40"
            >
              <badge.icon className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-foreground">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
