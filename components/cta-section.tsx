"use client"

import { ArrowRight, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  const scrollToContact = () => {
    const contactSection = document.getElementById("contacto")
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px]" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20 mb-8">
          <Shield className="h-8 w-8 text-primary" />
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-6 text-balance">
          Tu infraestructura puede tener vulnerabilidades ocultas
        </h2>

        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Solicita una evaluación de seguridad y descubre posibles riesgos antes de que los atacantes los encuentren.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            onClick={scrollToContact}
            className="group w-full sm:w-auto text-base px-8 py-6 bg-primary hover:bg-primary/90 shadow-[0_0_30px_rgba(59,130,246,0.5)] hover:shadow-[0_0_40px_rgba(59,130,246,0.7)] transition-all duration-300"
          >
            Solicitar servicios
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={scrollToContact}
            className="w-full sm:w-auto text-base px-8 py-6 border-border/60 bg-secondary/30 hover:bg-secondary/50"
          >
            Hablar con un experto
          </Button>
        </div>

        {/* Trust indicators */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            Sin compromiso
          </span>
          <span className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            Respuesta en menos de 24h
          </span>
          <span className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            100% Confidencial
          </span>
        </div>
      </div>
    </section>
  )
}
