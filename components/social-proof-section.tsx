const testimonials = [
  {
    quote:
      "CyberFort Labs transformó completamente nuestra postura de seguridad. Detectaron vulnerabilidades críticas que habían pasado desapercibidas.",
    author: "María González",
    role: "CTO, TechCorp",
    avatar: "MG",
  },
  {
    quote:
      "El equipo es increíblemente profesional y su sistema de monitoreo nos da tranquilidad absoluta. Altamente recomendados.",
    author: "Carlos Rodríguez",
    role: "Director de TI, FinanceHub",
    avatar: "CR",
  },
  {
    quote:
      "La automatización de reportes nos ahorra horas cada semana. Una inversión que vale cada centavo.",
    author: "Ana Martínez",
    role: "CISO, DataSafe Inc",
    avatar: "AM",
  },
]

const logos = [
  "TechCorp",
  "FinanceHub",
  "DataSafe",
  "SecureNet",
  "CloudFirst",
  "InnovateTech",
]

export function SocialProofSection() {
  return (
    <section className="py-24 bg-card/30 border-y border-border/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-medium text-primary mb-4">Casos de Éxito</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-4 text-balance">
            Construido para empresas que toman la seguridad en serio
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Empresas líderes confían en CyberFort Labs para proteger sus activos digitales
          </p>
        </div>

        {/* Client logos */}
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8 mb-20 opacity-60">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="text-xl font-semibold text-muted-foreground/60 hover:text-muted-foreground transition-colors"
            >
              {logo}
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-card border border-border/40 hover:border-primary/30 transition-all duration-300"
            >
              <p className="text-foreground leading-relaxed mb-6">"{testimonial.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-sm font-semibold text-primary">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-medium text-foreground">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
