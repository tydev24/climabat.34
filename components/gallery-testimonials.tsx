"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Quote, ChevronLeft, ChevronRight, ImageIcon } from "lucide-react"
import Image from "next/image"

export function GalleryTestimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      name: "Marie Dubois",
      location: "Montpellier",
      rating: 5,
      text: "Excellente prestation pour l'installation de notre climatisation réversible. L'équipe est arrivée à l'heure, le travail a été fait proprement et rapidement. Très bon rapport qualité-prix. Je recommande vivement !",
      service: "Installation climatisation",
      date: "Il y a 2 semaines",
    },
    {
      name: "Jean-Pierre Martin",
      location: "Béziers",
      rating: 5,
      text: "Service de dépannage très réactif. Problème résolu en moins d'une heure. Technicien compétent et sympathique. Prix honnête pour un service de qualité. Merci !",
      service: "Dépannage urgence",
      date: "Il y a 1 mois",
    },
    {
      name: "Sophie Leroy",
      location: "Sète",
      rating: 5,
      text: "Installation VMC parfaite, travail soigné et conseils utiles. L'équipe respecte les délais et laisse tout propre. Très satisfaite du résultat !",
      service: "Installation VMC",
      date: "Il y a 3 semaines",
    },
    {
      name: "Michel Rousseau",
      location: "Nîmes",
      rating: 5,
      text: "Entretien annuel impeccable. Technicien ponctuel et professionnel. Bon diagnostic et conseils pertinents. Je renouvelle chaque année avec confiance.",
      service: "Entretien climatisation",
      date: "Il y a 1 semaine",
    },
    {
      name: "Isabelle Moreau",
      location: "Lunel",
      rating: 5,
      text: "Installation pompe à chaleur réussie. Équipe professionnelle, devis clair et installation dans les temps. Déjà des économies sur la facture !",
      service: "Pompe à chaleur",
      date: "Il y a 2 mois",
    },
  ]

  const galleryImages = [
    {
      src: "/installation-climatisation-moderne-salon.jpg",
      alt: "Installation climatisation salon moderne",
      title: "Climatisation salon",
    },
    {
      src: "/pompe---chaleur-ext-rieur-maison.jpg",
      alt: "Pompe à chaleur installée à l'extérieur",
      title: "Pompe à chaleur",
    },
    {
      src: "/vmc-double-flux-installation-technique.jpg",
      alt: "Installation VMC double flux",
      title: "VMC double flux",
    },
    {
      src: "/technicien-hvac-travail-professionnel.jpg",
      alt: "Technicien au travail",
      title: "Intervention technique",
    },
    {
      src: "/climatisation-bureau-moderne-entreprise.jpg",
      alt: "Climatisation bureau professionnel",
      title: "Climatisation bureau",
    },
    {
      src: "/entretien-climatisation-nettoyage-filtre.jpg",
      alt: "Entretien et nettoyage climatisation",
      title: "Entretien climatisation",
    },
  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Gallery Section */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Nos Réalisations</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Galerie de Nos Interventions
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Découvrez quelques-unes de nos installations et interventions réalisées chez nos clients satisfaits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <Card key={index} className="overflow-hidden border hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="relative group">
                    <Image
                      src={image.src || "/placeholder.svg"}
                      alt={image.alt}
                      width={400}
                      height={300}
                      className="w-full h-64 object-cover transition-transform group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <ImageIcon className="w-8 h-8 text-white" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                      <h3 className="text-white font-semibold">{image.title}</h3>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div id="avis" className="bg-slate-50 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Avis Clients</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Ce Que Disent Nos Clients
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              La satisfaction de nos clients est notre priorité. Découvrez leurs témoignages sur nos interventions.
            </p>
          </div>

          {/* Current Testimonial */}
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-primary/10">
              <CardContent className="p-8 text-center">
                <Quote className="w-12 h-12 text-primary/20 mx-auto mb-6" />

                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <blockquote className="text-lg md:text-xl text-foreground mb-6 italic">
                  "{testimonials[currentTestimonial].text}"
                </blockquote>

                <div className="border-t pt-6">
                  <p className="font-semibold text-lg">{testimonials[currentTestimonial].name}</p>
                  <p className="text-muted-foreground">{testimonials[currentTestimonial].location}</p>
                  <Badge variant="secondary" className="mt-2">
                    {testimonials[currentTestimonial].service}
                  </Badge>
                  <p className="text-muted-foreground mt-2">{testimonials[currentTestimonial].date}</p>
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <Button variant="outline" size="icon" onClick={prevTestimonial} className="shadow-md hover:shadow-lg transition-all duration-300">
                <ChevronLeft className="w-4 h-4" />
              </Button>

              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentTestimonial ? "bg-primary" : "bg-gray-300"
                    }`}
                    onClick={() => setCurrentTestimonial(index)}
                  />
                ))}
              </div>

              <Button variant="outline" size="icon" onClick={nextTestimonial} className="shadow-md hover:shadow-lg transition-all duration-300">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Google Reviews CTA - Enhanced */}
          <div className="text-center mt-12">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-primary/10">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                <span className="text-lg font-semibold ml-2">4.9/5</span>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-primary">Vous aussi, partagez votre expérience !</h3>
              <p className="text-muted-foreground mb-6 text-lg">
                Votre avis nous aide à améliorer nos services et guide d'autres clients dans leur choix.
              </p>
              <Button
                className="bg-primary hover:bg-primary/90 shadow-lg text-lg px-8 py-3"
                size="lg"
                onClick={() => window.open("https://maps.app.goo.gl/VathqWNmrYVzSr6t7", "_blank")}
              >
                ⭐ Laisser un avis Google
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
