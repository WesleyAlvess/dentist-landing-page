import { Facebook, Instagram, Linkedin } from "lucide-react"

const socialLinks = [
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
]

const footerLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Servicos", href: "#servicos" },
  { label: "Beneficios", href: "#beneficios" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Contato", href: "#contato" },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-foreground py-20 overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-primary/10 blur-3xl translate-x-1/2 -translate-y-1/2" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#inicio" className="flex items-center gap-3 mb-8 group">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/30 transition-all duration-300 group-hover:scale-110">
                <span className="text-xl font-bold text-primary-foreground">S</span>
              </div>
              <span className="text-2xl font-semibold text-background">
                Sorriso
              </span>
            </a>
            <p className="max-w-md text-background/70 leading-relaxed text-lg">
              Transformando sorrisos e cuidando da sua saude bucal ha mais de 15 anos.
              Nossa missao e proporcionar atendimento de excelencia com tecnologia e humanizacao.
            </p>
            {/* Social Links */}
            <div className="mt-8 flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-background/10 text-background transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:scale-110 hover:shadow-lg hover:shadow-primary/30"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-6 text-sm font-semibold uppercase tracking-wider text-primary">
              Links Rapidos
            </h4>
            <ul className="space-y-4">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-background/70 transition-all duration-300 hover:text-background hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-6 text-sm font-semibold uppercase tracking-wider text-primary">
              Contato
            </h4>
            <ul className="space-y-5 text-background/70">
              <li className="group">
                <span className="block text-sm text-primary/80 mb-1">WhatsApp</span>
                <span className="text-background group-hover:text-primary transition-colors">(11) 99999-8888</span>
              </li>
              <li className="group">
                <span className="block text-sm text-primary/80 mb-1">Telefone</span>
                <span className="text-background group-hover:text-primary transition-colors">(11) 3333-4444</span>
              </li>
              <li className="group">
                <span className="block text-sm text-primary/80 mb-1">Endereco</span>
                <span className="text-background">Av. Paulista, 1000<br />Sao Paulo, SP</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 border-t border-background/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/50">
            &copy; {currentYear} Clinica Odontologica Exemplo. Todos os direitos reservados.
          </p>
          <p className="text-sm text-background/50">
            Projeto demonstrativo desenvolvido por Wesley Alves
          </p>
        </div>
      </div>
    </footer>
  )
}
