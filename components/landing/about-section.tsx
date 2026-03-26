"use client"

import { Award, Heart, Users } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const values = [
  {
    icon: Heart,
    title: "Atendimento Humanizado",
    description: "Tratamos cada paciente de forma unica, com atencao e cuidado personalizado.",
  },
  {
    icon: Award,
    title: "Excelencia Profissional",
    description: "Equipe altamente qualificada e em constante atualizacao tecnica.",
  },
  {
    icon: Users,
    title: "Confianca e Transparencia",
    description: "Construimos relacoes duradouras baseadas em honestidade e respeito.",
  },
]

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section 
      ref={sectionRef}
      id="sobre" 
      className="relative py-24 lg:py-36 bg-card overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl -translate-x-1/2 translate-y-1/2" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-center">
          {/* Content */}
          <div 
            className={`flex flex-col gap-8 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="flex flex-col gap-6">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-primary">
                Sobre nos
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance leading-tight">
                Cuidando do seu sorriso{" "}
                <span className="text-primary">ha mais de 15 anos</span>
              </h2>
              <div className="space-y-4">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  A Clinica Sorriso nasceu da paixao por transformar vidas atraves de 
                  sorrisos saudaveis e bonitos. Nossa missao e oferecer tratamentos 
                  odontologicos de excelencia em um ambiente acolhedor e moderno.
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Combinamos tecnologia de ultima geracao com um atendimento humanizado, 
                  garantindo que cada visita seja uma experiencia positiva e confortavel 
                  para nossos pacientes.
                </p>
              </div>
            </div>
          </div>

          {/* Values Grid */}
          <div className="grid gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className={`group flex gap-6 rounded-3xl border border-border bg-background p-8 transition-all duration-700 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1 ${
                  isVisible 
                    ? "opacity-100 translate-x-0" 
                    : "opacity-0 translate-x-12"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 transition-all duration-300 group-hover:from-primary group-hover:to-primary/80 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/30">
                  <value.icon className="h-8 w-8 text-primary transition-colors group-hover:text-primary-foreground" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
