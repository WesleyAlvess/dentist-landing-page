"use client"

import { Star, Quote } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const testimonials = [
  {
    name: "Maria Silva",
    role: "Paciente ha 5 anos",
    content:
      "Sempre tive medo de dentista, mas na Clinica Sorriso me sinto acolhida e segura. O atendimento e impecavel e os resultados superaram minhas expectativas!",
    rating: 5,
    initials: "MS",
  },
  {
    name: "Carlos Santos",
    role: "Paciente ha 3 anos",
    content:
      "Fiz meu clareamento dental aqui e estou extremamente satisfeito. A equipe e muito profissional e o ambiente e super confortavel. Recomendo!",
    rating: 5,
    initials: "CS",
  },
  {
    name: "Ana Oliveira",
    role: "Paciente ha 2 anos",
    content:
      "Excelente clinica! O Dr. Rafael e muito atencioso e explica tudo detalhadamente. Meus filhos tambem adoram ser atendidos aqui.",
    rating: 5,
    initials: "AO",
  },
]

export function TestimonialsSection() {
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
    <section ref={sectionRef} id="depoimentos" className="relative py-24 lg:py-36 bg-card overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent" />
      <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl translate-x-1/2 -translate-y-1/2" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div 
          className={`mx-auto max-w-3xl text-center mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-primary mb-6">
            Depoimentos
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance leading-tight">
            O que nossos{" "}
            <span className="text-primary">pacientes dizem</span>
          </h2>
          <p className="mt-6 text-lg lg:text-xl leading-relaxed text-muted-foreground max-w-2xl mx-auto">
            A satisfacao dos nossos pacientes e nosso maior orgulho. 
            Confira alguns depoimentos de quem ja transformou seu sorriso conosco.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`group relative flex flex-col rounded-3xl border border-border bg-background p-8 lg:p-10 transition-all duration-700 hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/40 hover:-translate-y-2 ${
                isVisible 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Quote Icon */}
              <div className="absolute -top-5 left-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-lg shadow-primary/30 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <Quote className="h-6 w-6 text-primary-foreground" />
                </div>
              </div>

              {/* Rating */}
              <div className="mb-6 mt-6 flex gap-1.5">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-primary text-primary transition-all duration-300 hover:scale-125"
                    style={{ transitionDelay: `${i * 50}ms` }}
                  />
                ))}
              </div>

              {/* Content */}
              <p className="mb-8 flex-1 text-foreground leading-relaxed text-lg">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 border-t border-border pt-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 transition-all duration-300 group-hover:from-primary group-hover:to-primary/80">
                  <span className="text-lg font-bold text-primary transition-colors group-hover:text-primary-foreground">
                    {testimonial.initials}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground text-lg">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              {/* Decorative Line */}
              <div className="absolute bottom-0 left-8 right-8 h-1 rounded-full bg-gradient-to-r from-transparent via-primary/0 to-transparent group-hover:via-primary/50 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
