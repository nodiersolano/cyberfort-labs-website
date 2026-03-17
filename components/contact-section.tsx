"use client"

import { useState } from "react"
import { Send, CheckCircle, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contacto" className="py-24 bg-card/30 border-y border-border/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left content */}
          <div>
            <span className="inline-block text-sm font-medium text-primary mb-4">Contacto</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-6 text-balance">
              Protege tu empresa hoy
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Completa el formulario y nuestro equipo de expertos se pondrá en contacto contigo para analizar tus necesidades de seguridad.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <span className="text-primary font-semibold">1</span>
                </div>
                <span className="text-foreground">Evaluación inicial gratuita</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <span className="text-primary font-semibold">2</span>
                </div>
                <span className="text-foreground">Propuesta personalizada</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <span className="text-primary font-semibold">3</span>
                </div>
                <span className="text-foreground">Implementación y soporte continuo</span>
              </div>
            </div>
          </div>

          {/* Right content - Form */}
          <div className="bg-card rounded-2xl border border-border/40 p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 border border-green-500/20 mb-6">
                  <CheckCircle className="h-8 w-8 text-green-500" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">¡Mensaje enviado!</h3>
                <p className="text-muted-foreground">
                  Nuestro equipo de CyberFort Labs revisará tu solicitud y se pondrá en contacto contigo en menos de 24 horas.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-foreground">Nombre</Label>
                    <Input
                      id="name"
                      placeholder="Tu nombre"
                      required
                      className="bg-secondary/30 border-border/60 focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company" className="text-foreground">Empresa</Label>
                    <Input
                      id="company"
                      placeholder="Nombre de tu empresa"
                      required
                      className="bg-secondary/30 border-border/60 focus:border-primary"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground">Correo electrónico</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="tu@empresa.com"
                    required
                    className="bg-secondary/30 border-border/60 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="website" className="text-foreground">Sitio web o dominio</Label>
                  <Input
                    id="website"
                    placeholder="www.tuempresa.com"
                    className="bg-secondary/30 border-border/60 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-foreground">Mensaje</Label>
                  <Textarea
                    id="message"
                    placeholder="Cuéntanos sobre tus necesidades de seguridad..."
                    rows={4}
                    className="bg-secondary/30 border-border/60 focus:border-primary resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] transition-all duration-300"
                >
                  Enviar solicitud
                  <Send className="ml-2 h-4 w-4" />
                </Button>

                <div className="flex items-start gap-3 pt-2">
                  <div className="flex-shrink-0 h-8 w-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Shield className="h-4 w-4 text-primary" />
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Nuestro equipo de CyberFort Labs revisará tu solicitud y se pondrá en contacto contigo en menos de 24 horas.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
