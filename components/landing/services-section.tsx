"use client"

import { Sparkles, Sun, CircleDot, Smile, Wrench, ArrowRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const services = [
  {
    icon: Sparkles,
    title: "Limpeza Dental",
    description:
      "Remocao profissional de tartaro e placa bacteriana para manter seus dentes saudaveis e brilhantes.",
    color: "from-sky-500/20 to-sky-500/5",
    hoverColor: "group-hover:from-sky-500 group-hover:to-sky-400",
  },
  {
    icon: Sun,
    title: "Clareamento",
    description:
      "Devolva o brilho natural dos seus dentes com tecnicas seguras e resultados duradouros.",
    color: "from-amber-500/20 to-amber-500/5",
    hoverColor: "group-hover:from-amber-500 group-hover:to-amber-400",
  },
  {
    icon: CircleDot,
    title: "Implantes",
    description:
      "Recupere seu sorriso completo com implantes de alta qualidade e tecnologia avancada.",
    color: "from-primary/20 to-primary/5",
    hoverColor: "group-hover:from-primary group-hover:to-primary/80",
  },
  {
    icon: Smile,
    title: "Ortodontia",
    description:
      "Alinhe seus dentes com aparelhos convencionais ou invisiveis para um sorriso perfeito.",
    color: "from-emerald-500/20 to-emerald-500/5",
    hoverColor: "group-hover:from-emerald-500 group-hover:to-emerald-400",
  },
  {
    icon: Wrench,
    title: "Restauracao",
    description:
      "Restaure a forma e funcao dos seus dentes com materiais esteticos e duraveis.",
    color: "from-rose-500/20 to-rose-500/5",
    hoverColor: "group-hover:from-rose-500 group-hover:to-rose-400",
  },
]

export function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false)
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

  return (
    <section ref={sectionRef} id="servicos" className="relative py-24 lg:py-36 bg-background overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-primary/5 blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl translate-x-1/3 translate-y-1/3" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div 
          className={`mx-auto max-w-3xl text-center mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-primary mb-6">
            Nossos Servicos
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance leading-tight">
            Tratamentos completos para sua{" "}
            <span className="text-primary">saude bucal</span>
          </h2>
          <p className="mt-6 text-lg lg:text-xl leading-relaxed text-muted-foreground max-w-2xl mx-auto">
            Oferecemos uma gama completa de servicos odontologicos para cuidar 
            do seu sorriso em todas as fases da vida.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-3xl border border-border bg-card p-8 lg:p-10 transition-all duration-700 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 cursor-pointer ${
                isVisible 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className={`mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${service.color} ${service.hoverColor} transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg`}>
                <service.icon className="h-8 w-8 text-primary transition-colors duration-500 group-hover:text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="mb-4 text-xl lg:text-2xl font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Learn More Link */}
              <div className="flex items-center gap-2 text-primary font-medium opacity-0 translate-x-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                <span>Saiba mais</span>
                <ArrowRight className="h-4 w-4" />
              </div>

              {/* Hover Decoration */}
              <div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-primary/5 transition-all duration-500 group-hover:scale-[3] group-hover:bg-primary/10" />
              <div className="absolute top-0 right-0 h-24 w-24 rounded-bl-[100px] bg-gradient-to-br from-primary/10 to-transparent opacity-0 transition-all duration-500 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
