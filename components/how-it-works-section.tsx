import { ClipboardCheck, BarChart3, ShieldCheck } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Evaluación de seguridad",
    description: "Analizamos tu infraestructura para detectar posibles vulnerabilidades y puntos débiles en tu sistema.",
  },
  {
    number: "02",
    icon: BarChart3,
    title: "Análisis de riesgos",
    description: "Identificamos debilidades y generamos un reporte detallado con priorización de amenazas.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Protección y automatización",
    description: "Implementamos monitoreo continuo y automatización para proteger tus sistemas 24/7.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="py-24 bg-card/30 border-y border-border/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-medium text-primary mb-4">Proceso Simple</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight text-balance">
            Cómo funciona
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Un proceso claro y eficiente para proteger tu infraestructura
          </p>
        </div>

        <div className="relative">
          {/* Connection line */}
          <div className="hidden md:block absolute top-24 left-[16.67%] right-[16.67%] h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                <div className="text-center">
                  {/* Step number and icon */}
                  <div className="relative inline-flex flex-col items-center">
                    <span className="text-6xl font-bold text-primary/10 mb-4">{step.number}</span>
                    <div className="absolute top-8 h-16 w-16 rounded-2xl bg-card border border-primary/30 flex items-center justify-center shadow-lg shadow-primary/10 group-hover:border-primary/50 group-hover:shadow-primary/20 transition-all duration-300">
                      <step.icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="mt-16">
                    <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
