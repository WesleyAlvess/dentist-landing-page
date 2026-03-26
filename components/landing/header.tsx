"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Servicos" },
  { href: "#beneficios", label: "Beneficios" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#contato", label: "Contato" },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleLinkClick = () => {
    setIsMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-card/95 backdrop-blur-xl shadow-lg shadow-foreground/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-3 group">
            <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/30 transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-primary/40 ${isScrolled ? "" : "shadow-primary/50"}`}>
              <span className="text-xl font-bold text-primary-foreground">S</span>
            </div>
            <span className={`text-xl font-semibold transition-colors duration-300 ${isScrolled ? "text-foreground" : "text-background"}`}>
              Sorriso
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full hover:bg-primary/10 ${
                  isScrolled 
                    ? "text-muted-foreground hover:text-foreground" 
                    : "text-background/80 hover:text-background hover:bg-background/10"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button asChild size="lg" className="rounded-full px-7 shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 hover:scale-105">
              <a href="#contato">Agendar Consulta</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`rounded-xl p-2.5 transition-all duration-300 lg:hidden ${
              isScrolled 
                ? "text-foreground hover:bg-muted" 
                : "text-background hover:bg-background/10"
            }`}
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-500 overflow-hidden ${
          isMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="bg-card/98 backdrop-blur-xl border-t border-border/50 px-4 py-6 mt-3 mx-4 rounded-2xl shadow-xl">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-xl px-5 py-4 text-base font-medium text-foreground transition-all duration-300 hover:bg-primary/10 hover:text-primary"
              >
                {link.label}
              </a>
            ))}
            <Button asChild size="lg" className="mt-4 w-full rounded-full shadow-lg shadow-primary/30">
              <a href="#contato" onClick={handleLinkClick}>
                Agendar Consulta
              </a>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}
