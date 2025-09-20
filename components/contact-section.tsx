"use client"

import type React from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Phone, Mail, MapPin, Clock, Calendar } from "lucide-react"

export function ContactSection() {
  
  
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-slate-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Contact</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Contactez-Nous Dès Maintenant
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Besoin d'un devis ou d'une intervention ? Notre équipe est à votre disposition pour répondre à toutes vos
            questions.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 mb-16">
          {/* Contact Info & Calendly */}
          <div className="space-y-6">
            {/* Contact Information */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Informations de Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4 p-3 bg-primary/5 rounded-lg">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Téléphone</p>
                    <p className="text-muted-foreground text-lg">07 48 29 54 92</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-3 bg-accent/5 rounded-lg">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-muted-foreground">climabat34@outlook.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-3 bg-primary/5 rounded-lg">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Zone d'intervention</p>
                    <p className="text-muted-foreground">Hérault (34) et environs</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-3 bg-accent/5 rounded-lg">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium">Horaires</p>
                    <p className="text-muted-foreground">Lun-Ven: 8h-18h | Sam: 9h-17h</p>
                    <p className="text-sm text-primary font-medium">Urgences 7j/7</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Calendly Integration */}
            <Card className="bg-gradient-to-br from-primary to-primary/80 text-white shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Calendar className="w-5 h-5" />
                  Prise de Rendez-vous
                </CardTitle>
                <CardDescription className="text-white/80">
                  Planifiez votre intervention en quelques clics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-white/90">
                  Réservez directement un créneau avec nos experts pour un diagnostic, un devis ou une intervention.
                </p>
                <Button
                  variant="secondary"
                  className="w-full shadow-lg hover:shadow-xl transition-all"
                  onClick={() => {
                    if (window.Calendly) {
                      window.Calendly.initPopupWidget({
                        url: "https://calendly.com/micheledoire74/30min",
                      })
                    }
                  }}
                >
                  Prendre rendez-vous maintenant
                </Button>
              </CardContent>
            </Card>

            {/* Google Maps */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Notre Zone d'Intervention</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="w-full h-64 bg-slate-200 rounded-b-lg overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d186963.0!2d3.8767!3d43.6119!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12b6af0725dd9db1%3A0xad8756742894e802!2sH%C3%A9rault!5e0!3m2!1sfr!2sfr!4v1635789012345!5m2!1sfr!2sfr"
                    width="100%"
                    height="256"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Zone d'intervention Climabat.34"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Social Media */}
        <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-semibold mb-6 text-primary">Suivez-nous sur les réseaux sociaux</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              variant="outline"
              size="lg"
              className="hover:bg-primary hover:text-white transition-all bg-transparent"
              asChild
            >
              <a href="https://facebook.com/Climabat34" target="_blank" rel="noopener noreferrer">
                📘 Facebook
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="hover:bg-primary hover:text-white transition-all bg-transparent"
              asChild
            >
              <a href="https://instagram.com/Climabat.34" target="_blank" rel="noopener noreferrer">
                📸 Instagram
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="hover:bg-primary hover:text-white transition-all bg-transparent"
              asChild
            >
              <a href="https://tiktok.com/@climabat.34" target="_blank" rel="noopener noreferrer">
                🎵 TikTok
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
