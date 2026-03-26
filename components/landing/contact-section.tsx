"use client"

import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, Clock, ArrowRight, Sparkles } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const contactInfo = [
  {
    icon: Phone,
    label: "WhatsApp",
    value: "(11) 99999-8888",
    href: "https://wa.me/5511999998888",
  },
  {
    icon: Phone,
    label: "Telefone",
    value: "(11) 3333-4444",
    href: "tel:+551133334444",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "contato@clinicasorriso.com.br",
    href: "mailto:contato@clinicasorriso.com.br",
  },
  {
    icon: MapPin,
    label: "Endereco",
    value: "Av. Paulista, 1000 - Sao Paulo, SP",
    href: "https://maps.google.com",
  },
]

const workingHours = [
  { day: "Segunda a Sexta", hours: "08:00 - 19:00" },
  { day: "Sabado", hours: "08:00 - 13:00" },
  { day: "Domingo", hours: "Fechado" },
]

export function ContactSection() {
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
    <section ref={sectionRef} id="contato" className="relative py-24 lg:py-36 bg-background overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-primary/5 blur-3xl -translate-x-1/2 translate-y-1/2" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* CTA Banner */}
        <div 
          className={`relative overflow-hidden rounded-[2.5rem] p-10 md:p-14 lg:p-20 mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-primary/80" />
          
          {/* Animated Pattern */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,_rgba(255,255,255,0.2)_0%,_transparent_50%)]" />
            <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,_rgba(255,255,255,0.15)_0%,_transparent_50%)]" />
          </div>

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-foreground/20 backdrop-blur-sm mb-8">
              <Sparkles className="h-8 w-8 text-primary-foreground" />
            </div>
            
            <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl xl:text-6xl text-balance leading-tight">
              Agende sua consulta agora
            </h2>
            <p className="mt-6 max-w-2xl text-lg lg:text-xl text-primary-foreground/80">
              De o primeiro passo para transformar seu sorriso. 
              Nossa equipe esta pronta para atende-lo com excelencia.
            </p>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="mt-10 rounded-full px-10 py-7 gap-3 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <a
                href="https://wa.me/5511999998888"
                target="_blank"
                rel="noopener noreferrer"
              >
                Falar no WhatsApp
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-primary-foreground/10 -translate-y-1/2 translate-x-1/2 blur-sm" />
          <div className="absolute bottom-0 left-0 h-56 w-56 rounded-full bg-primary-foreground/10 translate-y-1/2 -translate-x-1/2 blur-sm" />
          <div className="absolute top-1/2 left-1/4 h-4 w-4 rounded-full bg-primary-foreground/30" />
          <div className="absolute top-1/3 right-1/4 h-6 w-6 rounded-full bg-primary-foreground/20" />
        </div>

        {/* Contact Info Grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact Cards */}
          <div 
            className={`grid gap-4 sm:grid-cols-2 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            {contactInfo.map((info, index) => (
              <a
                key={index}
                href={info.href}
                target={info.href.startsWith("http") ? "_blank" : undefined}
                rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 transition-all duration-300 group-hover:from-primary group-hover:to-primary/80 group-hover:scale-110">
                  <info.icon className="h-6 w-6 text-primary transition-colors group-hover:text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{info.label}</p>
                  <p className="font-semibold text-foreground">{info.value}</p>
                </div>
              </a>
            ))}
          </div>

          {/* Working Hours */}
          <div 
            className={`rounded-3xl border border-border bg-card p-8 lg:p-10 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5">
                <Clock className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl lg:text-2xl font-semibold text-foreground">
                Horario de Funcionamento
              </h3>
            </div>
            <div className="space-y-5">
              {workingHours.map((schedule, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between border-b border-border pb-5 last:border-0 last:pb-0"
                >
                  <span className="text-muted-foreground text-lg">{schedule.day}</span>
                  <span className="font-semibold text-foreground text-lg bg-primary/5 px-4 py-1 rounded-full">
                    {schedule.hours}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
