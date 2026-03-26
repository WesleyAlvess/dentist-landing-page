"use client"

import { Heart, Monitor, Sofa, GraduationCap, CalendarCheck, Shield } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const benefits = [
  {
    icon: Heart,
    title: "Atendimento Humanizado",
    description: "Tratamento personalizado e acolhedor para cada paciente.",
  },
  {
    icon: Monitor,
    title: "Equipamentos Modernos",
    description: "Tecnologia de ultima geracao para diagnosticos precisos.",
  },
  {
    icon: Sofa,
    title: "Ambiente Confortavel",
    description: "Espaco planejado para seu conforto e bem-estar.",
  },
  {
    icon: GraduationCap,
    title: "Profissionais Qualificados",
    description: "Equipe especializada e em constante atualizacao.",
  },
  {
    icon: CalendarCheck,
    title: "Agendamento Facil",
    description: "Marque sua consulta online de forma rapida e pratica.",
  },
  {
    icon: Shield,
    title: "Biosseguranca",
    description: "Protocolos rigorosos para sua seguranca e tranquilidade.",
  },
]

export function BenefitsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section 
      ref={sectionRef}
      id="beneficios" 
      className="relative py-24 lg:py-36 overflow-hidden"
    >
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-background"
        style={{ transform: `translateY(${scrollY * 0.05}px)` }}
      />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div 
          className={`mx-auto max-w-3xl text-center mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/20 backdrop-blur-sm px-4 py-2 text-sm font-semibold uppercase tracking-wider text-primary mb-6">
            Diferenciais
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance leading-tight">
            Por que escolher a{" "}
            <span className="text-primary">Clinica Sorriso</span>?
          </h2>
          <p className="mt-6 text-lg lg:text-xl leading-relaxed text-muted-foreground max-w-2xl mx-auto">
            Descubra os diferenciais que fazem da Clinica Sorriso a escolha 
            certa para cuidar da sua saude bucal.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className={`group relative flex flex-col items-center text-center p-10 rounded-3xl bg-card/80 backdrop-blur-sm border border-border transition-all duration-700 hover:shadow-2xl hover:shadow-primary/15 hover:border-primary/40 hover:-translate-y-2 ${
                isVisible 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:via-transparent group-hover:to-primary/5 transition-all duration-500" />

              {/* Icon */}
              <div className="relative mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 transition-all duration-500 group-hover:from-primary group-hover:to-primary/80 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-primary/30 group-hover:rotate-3">
                <benefit.icon className="h-10 w-10 text-primary transition-all duration-500 group-hover:text-primary-foreground group-hover:scale-110" />
              </div>

              {/* Content */}
              <h3 className="relative mb-3 text-xl font-semibold text-foreground">
                {benefit.title}
              </h3>
              <p className="relative text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>

              {/* Corner Decoration */}
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary/0 rounded-tr-xl group-hover:border-primary/30 transition-all duration-500" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-primary/0 rounded-bl-xl group-hover:border-primary/30 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
