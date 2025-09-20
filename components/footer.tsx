import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Facebook, Instagram, Star } from "lucide-react"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Image
                src="/images/climabat-logo.png"
                alt="Climabat.34"
                width={40}
                height={40}
                className="w-10 h-10 bg-white rounded p-1"
              />
              <span className="text-2xl font-bold">Climabat.34</span>
            </div>
            <p className="text-slate-300 mb-6 max-w-md leading-relaxed">
              Votre spécialiste du confort thermique à domicile. Installation, dépannage et entretien de systèmes de
              chauffage, ventilation et climatisation dans l'Hérault.
            </p>
            
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-primary">Nos Services</h3>
            <ul className="space-y-3 text-slate-300">
              <li>
                <a href="#services" className="hover:text-primary transition-colors flex items-center gap-2">
                  <span className="w-1 h-1 bg-primary rounded-full"></span>
                  Installation climatisation
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition-colors flex items-center gap-2">
                  <span className="w-1 h-1 bg-primary rounded-full"></span>
                  Pompes à chaleur
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition-colors flex items-center gap-2">
                  <span className="w-1 h-1 bg-primary rounded-full"></span>
                  VMC et ventilation
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition-colors flex items-center gap-2">
                  <span className="w-1 h-1 bg-primary rounded-full"></span>
                  Entretien et dépannage
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition-colors flex items-center gap-2">
                  <span className="w-1 h-1 bg-primary rounded-full"></span>
                  Service d'urgence
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-accent">Liens Rapides</h3>
            <ul className="space-y-3 text-slate-300 mb-6">
              <li>
                <a href="#accueil" className="hover:text-accent transition-colors flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Accueil
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-accent transition-colors flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Services
                </a>
              </li>
              <li>
                <a href="#galerie" className="hover:text-accent transition-colors flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Galerie
                </a>
              </li>
              <li>
                <a href="#avis" className="hover:text-accent transition-colors flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Avis clients
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-accent transition-colors flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Contact
                </a>
              </li>
            </ul>
            <Button className="bg-primary hover:bg-primary/90 w-full shadow-lg hover:shadow-xl transition-all">
              Devis gratuit
            </Button>
          </div>
        </div>

        <Separator className="my-8 bg-slate-700" />

        {/* Social Media & Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <span className="text-slate-300">Suivez-nous :</span>
            <div className="flex gap-3">
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="text-slate-300 hover:text-primary hover:bg-primary/10 transition-all"
              >
                <a href="https://facebook.com/Climabat34" target="_blank" rel="noopener noreferrer">
                  <Facebook className="w-5 h-5" />
                </a>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="text-slate-300 hover:text-primary hover:bg-primary/10 transition-all"
              >
                <a href="https://instagram.com/Climabat.34" target="_blank" rel="noopener noreferrer">
                  <Instagram className="w-5 h-5" />
                </a>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="text-slate-300 hover:text-primary hover:bg-primary/10 transition-all"
              >
                <a href="https://tiktok.com/@climabat.34" target="_blank" rel="noopener noreferrer">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </a>
              </Button>
            </div>
          </div>

          <div className="text-center md:text-right text-slate-400 text-sm">
            <div className="flex items-center justify-center md:justify-end gap-2 mb-2">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              </div>
              <span className="text-yellow-400 font-medium">4.9/5</span>
            </div>
            <p>&copy; 2025 Climabat.34. Tous droits réservés.</p>
            <p className="mt-1">Entreprise spécialisée en chauffage, ventilation et climatisation - Hérault (34)</p>
          </div>
        </div>

        
      </div>
    </footer>
  )
}
