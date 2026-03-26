"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2, Play } from "lucide-react"
import { useEffect, useState } from "react"

const highlights = [
  "Atendimento humanizado",
  "Tecnologia de ponta",
  "Resultados garantidos",
]

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${scrollY * 0.4}px)` }}
      >
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          className="object-cover scale-110"
          priority
          quality={90}
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-foreground/95 via-foreground/80 to-foreground/40" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-foreground/60 via-transparent to-foreground/30" />

      {/* Animated Shapes */}
      <div className="absolute top-1/4 right-1/4 z-10 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 left-1/4 z-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl animate-pulse delay-1000" />

      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Content */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-6">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary/20 backdrop-blur-sm px-5 py-2.5 text-sm font-medium text-primary-foreground border border-primary/30 shadow-lg shadow-primary/20">
                <span className="h-2.5 w-2.5 rounded-full bg-primary animate-pulse" />
                Excelencia em Odontologia
              </span>

              <h1 className="text-4xl font-bold tracking-tight text-background sm:text-5xl lg:text-6xl xl:text-7xl text-balance leading-tight">
                O sorriso que voce sempre{" "}
                <span className="text-primary relative">
                  sonhou
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
                    <path d="M2 6C50 2 150 2 198 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-primary/60" />
                  </svg>
                </span>
              </h1>

              <p className="max-w-xl text-lg lg:text-xl leading-relaxed text-background/80">
                Atendimento odontologico moderno, acolhedor e focado no bem-estar de cada paciente.
                Cuidamos do seu sorriso com atencao, tecnologia e acompanhamento personalizado.
              </p>
            </div>

            {/* Highlights */}
            <div className="flex flex-wrap gap-4 lg:gap-6">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-sm lg:text-base text-background/90"
                >
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 backdrop-blur-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                  </div>
                  {item}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg" className="rounded-full px-8 py-6 gap-2 text-base shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300 hover:scale-105">
                <a href="#contato">
                  Agendar Consulta
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full px-8 py-6 text-base border-background/30 bg-background/10 backdrop-blur-sm text-background hover:bg-background/20 hover:border-background/50 transition-all duration-300"
              >
                <a href="#servicos" className="gap-2">
                  <Play className="h-4 w-4" />
                  Conhecer Servicos
                </a>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 lg:gap-12 pt-8 mt-4 border-t border-background/20">
              <div className="group">
                <p className="text-4xl lg:text-5xl font-bold text-background group-hover:text-primary transition-colors">+15</p>
                <p className="text-sm lg:text-base text-background/60 mt-1">Anos de experiencia</p>
              </div>
              <div className="group">
                <p className="text-4xl lg:text-5xl font-bold text-background group-hover:text-primary transition-colors">+10mil</p>
                <p className="text-sm lg:text-base text-background/60 mt-1">Pacientes atendidos</p>
              </div>
              <div className="group">
                <p className="text-4xl lg:text-5xl font-bold text-background group-hover:text-primary transition-colors">98%</p>
                <p className="text-sm lg:text-base text-background/60 mt-1">Satisfacao</p>
              </div>
            </div>
          </div>

          {/* Featured Card - Desktop Only */}
          <div className="relative hidden lg:block">
            <div
              className="relative rounded-3xl overflow-hidden shadow-2xl border border-background/10"
              style={{ transform: `translateY(${scrollY * -0.1}px)` }}
            >
              <Image
                src="/images/hero-dental.jpg"
                alt="Clinica odontologica moderna e acolhedora"
                width={600}
                height={700}
                className="object-cover w-full h-[500px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent" />

              {/* Floating Info Card */}
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-background/95 backdrop-blur-md p-6 shadow-xl border border-border">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                    <CheckCircle2 className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-lg">Agendamento Facil</p>
                    <p className="text-muted-foreground">Marque online em segundos</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 h-24 w-24 rounded-2xl bg-primary/30 backdrop-blur-sm -z-10" />
            <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-2xl bg-primary/20 backdrop-blur-sm -z-10" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="text-xs text-background/60 uppercase tracking-widest">Role para explorar</span>
        <div className="h-12 w-7 rounded-full border-2 border-background/30 flex justify-center pt-2">
          <div className="h-2.5 w-1.5 rounded-full bg-background/60 animate-bounce" />
        </div>
      </div>
    </section>
  )
}
