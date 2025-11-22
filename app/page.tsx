"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { PortfolioGallery } from "@/components/portfolio-gallery"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Button } from "@/components/ui/button"
import { ArrowRight, Settings, Phone, MapPin, Mail, Instagram, Menu, X } from "lucide-react"
import Image from "next/image"
import { getSettings } from "@/lib/settings-storage"

export default function HomePage() {
  const [whatsappNumber, setWhatsappNumber] = useState("")
  const [instagram, setInstagram] = useState("")
  const [email, setEmail] = useState("")
  const [location, setLocation] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const settings = getSettings()
    setWhatsappNumber(settings.whatsappNumber)
    setInstagram(settings.instagram)
    setEmail(settings.email)
    setLocation(settings.location)
  }, [])

  const whatsappLink = `https://wa.me/55${whatsappNumber.replace(/\D/g, "")}`

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setMobileMenuOpen(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 sm:gap-3">
              <Image
                src="/images/chatgpt-20image-2022-20de-20nov.png"
                alt="Webinity"
                width={40}
                height={40}
                className="w-8 h-8 sm:w-10 sm:h-10"
              />
              <span className="text-xl sm:text-2xl font-bold text-slate-900">Webinity</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <button
                onClick={() => scrollToSection("inicio")}
                className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection("projetos")}
                className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
              >
                Projetos
              </button>
              <button
                onClick={() => scrollToSection("avaliacoes")}
                className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
              >
                Avaliações
              </button>
              <button
                onClick={() => scrollToSection("contato")}
                className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
              >
                Contato
              </button>
              <Link href="/admin">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 border-slate-300 hover:bg-slate-100 bg-transparent"
                >
                  <Settings className="w-4 h-4" />
                  Admin
                </Button>
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 space-y-2 border-t border-slate-200 pt-4">
              <button
                onClick={() => scrollToSection("inicio")}
                className="block w-full text-left px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection("projetos")}
                className="block w-full text-left px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                Projetos
              </button>
              <button
                onClick={() => scrollToSection("avaliacoes")}
                className="block w-full text-left px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                Avaliações
              </button>
              <button
                onClick={() => scrollToSection("contato")}
                className="block w-full text-left px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                Contato
              </button>
              <Link href="/admin" className="block">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full gap-2 border-slate-300 hover:bg-slate-100 bg-transparent"
                >
                  <Settings className="w-4 h-4" />
                  Admin
                </Button>
              </Link>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="container mx-auto px-4 sm:px-6 py-12 sm:py-20 lg:py-28">
        <div className="max-w-5xl">
          <div className="inline-block mb-4 px-3 sm:px-4 py-2 bg-blue-600/10 border border-blue-600/20 rounded-full">
            <span className="text-xs sm:text-sm font-medium text-blue-700">
              3 anos de experiência em desenvolvimento web
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold text-slate-900 mb-4 sm:mb-6 text-balance leading-tight">
            Transformamos suas <span className="text-blue-600">ideias</span> em sites profissionais
          </h1>
          <p className="text-base sm:text-xl text-slate-600 mb-6 sm:mb-8 leading-relaxed max-w-2xl">
            Desenvolvedor web em formação pelo IFC Campus Avançado em Técnico em Informática para Internet. Criando
            experiências digitais que combinam design moderno e performance excepcional.
          </p>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="w-full sm:w-auto gap-2 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25"
            >
              <Phone className="w-5 h-5" />
              Solicitar orçamento
              <ArrowRight className="w-4 h-4" />
            </Button>
          </a>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="projetos" className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-3 sm:mb-4">
            Projetos desenvolvidos
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Explore nossa coleção de sites desenvolvidos para clientes em diversos segmentos. Clique em qualquer projeto
            para visitar o site.
          </p>
        </div>

        <PortfolioGallery />
      </section>

      {/* Testimonials Section */}
      <div id="avaliacoes">
        <TestimonialsSection />
      </div>

      {/* Footer */}
      <footer id="contato" className="border-t border-slate-200 mt-16 sm:mt-24 bg-slate-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
            {/* Logo */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src="/images/chatgpt-20image-2022-20de-20nov.png"
                  alt="Webinity"
                  width={32}
                  height={32}
                  className="w-8 h-8"
                />
                <span className="text-xl font-bold">Webinity</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Criando experiências digitais profissionais para o seu negócio.
              </p>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-semibold mb-4">Contato</h3>
              <div className="space-y-3 text-sm">
                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4 flex-shrink-0" />
                    <span className="break-all">{email}</span>
                  </a>
                )}
                {whatsappNumber && (
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 flex-shrink-0" />
                    {whatsappNumber}
                  </a>
                )}
                {location && (
                  <div className="flex items-center gap-2 text-slate-400">
                    <MapPin className="w-4 h-4 flex-shrink-0" />
                    <span className="break-words">{location}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Social */}
            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="font-semibold mb-4">Redes Sociais</h3>
              {instagram && (
                <a
                  href={instagram.startsWith("http") ? instagram : `https://instagram.com/${instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                  Instagram
                </a>
              )}
            </div>
          </div>

          <div className="border-t border-slate-800 pt-6">
            <p className="text-sm text-slate-400 text-center">© 2025 Webinity. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
