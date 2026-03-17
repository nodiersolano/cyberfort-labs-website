"use client"

import { Search, Shield, Cog, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const services = [
  {
    icon: Shield,
    title: "Auditoría de Ciberseguridad",
    description:
      "Análisis profundo de tu infraestructura para detectar vulnerabilidades antes de que sean explotadas.",
    features: ["Análisis de infraestructura", "Revisión de configuraciones", "Evaluación de riesgos"],
  },
  {
    icon: Search,
    title: "Escaneo de Vulnerabilidades",
    description:
      "Escaneos automatizados que detectan riesgos y configuraciones inseguras en tiempo real.",
    features: ["Escaneos automáticos", "Detección de CVEs", "Reportes detallados"],
  },
  {
    icon: Cog,
    title: "Automatización de Seguridad",
    description:
      "Automatizamos monitoreo, alertas y reportes para mejorar la protección de tu empresa.",
    features: ["Monitoreo continuo", "Alertas inteligentes", "Reportes automáticos"],
  },
]

export function ServicesSection() {
  return (
    <section id="servicios" className="py-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-medium text-primary mb-4">Nuestros Servicios</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight text-balance">
            Soluciones de seguridad<br />para empresas modernas
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl bg-card border border-border/40 hover:border-primary/40 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5"
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <div className="h-14 w-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{service.description}</p>

                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  variant="ghost"
                  className="mt-6 w-full justify-center text-primary hover:text-primary hover:bg-primary/10"
                >
                  Saber más
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
