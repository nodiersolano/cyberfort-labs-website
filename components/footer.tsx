import { Mail, Linkedin, Instagram } from "lucide-react"
import { CyberfortLogo } from "@/components/cyberfort-logo"

export function Footer() {
  return (
    <footer className="py-12 border-t border-border/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <CyberfortLogo size={40} />
              <span className="text-lg font-semibold tracking-tight text-foreground">
                CyberFort Labs
              </span>
            </div>
            <p className="text-muted-foreground text-sm max-w-sm mb-6">
              Ciberseguridad y Automatización de Seguridad para empresas que toman la protección de sus activos digitales en serio.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="mailto:labscyberfort@gmail.com"
                className="h-10 w-10 rounded-lg bg-secondary/50 border border-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/nodier-alberto-alzate-solano/?skipRedirect=true"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-lg bg-secondary/50 border border-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/cyberfortlabs/"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-lg bg-secondary/50 border border-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Servicios</h3>
            <ul className="space-y-3">
              <li>
                <a href="#servicios" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Auditoría de Ciberseguridad
                </a>
              </li>
              <li>
                <a href="#servicios" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Escaneo de Vulnerabilidades
                </a>
              </li>
              <li>
                <a href="#servicios" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Automatización de Seguridad
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Consultoría
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Empresa</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Sobre Nosotros
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Carreras
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} CyberFort Labs. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Política de Privacidad
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Términos de Servicio
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
