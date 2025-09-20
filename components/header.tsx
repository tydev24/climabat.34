"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone } from "lucide-react"
import Image from "next/image"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMenuOpen(false)
    }
  }

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-professional" : "bg-white/90 backdrop-blur-sm shadow-card"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => scrollToSection("accueil")}>
            <Image
              src="/images/climabat-logo.png"
              alt="Climabat.34"
              width={40}
              height={40}
              className="w-10 h-10 lg:w-12 lg:h-12 group-hover:scale-110 transition-transform duration-300"
            />
            <span className="text-xl lg:text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
              Climabat.34
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {[
              { id: "accueil", label: "Accueil" },
              { id: "services", label: "Services" },
              { id: "galerie", label: "Galerie" },
              { id: "avis", label: "Avis" },
              { id: "contact", label: "Contact" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-foreground hover:text-primary transition-colors duration-300 font-medium relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </nav>

          {/* Contact Info */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
              <Phone className="w-4 h-4 text-primary" />
              <a href="tel:0748295492" className="hover:text-primary transition-colors duration-300 font-medium">
                07 48 29 54 92
              </a>
            </div>
            <Button
              className="bg-primary hover:bg-primary/90 shadow-card hover:shadow-professional transition-all duration-300"
              onClick={() => scrollToSection("contact")}
            >
              Devis gratuit
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-primary/10 rounded-lg transition-colors duration-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t bg-white/95 backdrop-blur-md shadow-lg animate-fade-in">
            <nav className="flex flex-col space-y-4">
              {[
                { id: "accueil", label: "Accueil" },
                { id: "services", label: "Services" },
                { id: "galerie", label: "Galerie" },
                { id: "avis", label: "Avis" },
                { id: "contact", label: "Contact" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-foreground hover:text-primary transition-colors duration-300 text-left font-medium py-2"
                >
                  {item.label}
                </button>
              ))}
              <div className="flex items-center space-x-2 text-sm pt-2">
                <Phone className="w-4 h-4 text-primary" />
                <a href="tel:0748295492" className="hover:text-primary transition-colors duration-300 font-medium">
                  07 48 29 54 92
                </a>
              </div>
              <Button
                className="bg-primary hover:bg-primary/90 w-fit shadow-card hover:shadow-professional transition-all duration-300"
                onClick={() => scrollToSection("contact")}
              >
                Devis gratuit
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
