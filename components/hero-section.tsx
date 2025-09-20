import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Snowflake, Flame, Wind, Star } from "lucide-react"

export function HeroSection() {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/hvac-equipment-modern-interior.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-slate-900/60" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-6 bg-primary/20 text-white border-primary/30 backdrop-blur-sm">
            ❄️🔥 Votre spécialiste du confort thermique à domicile
          </Badge>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 py-8 text-balance leading-tight">
            Installation & Dépannage
            <span className="text-primary block">CVC Professionnel</span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-200 mb-8 max-w-3xl mx-auto text-pretty leading-relaxed">
            Climatisation, chauffage et ventilation. Solutions sur mesure pour votre confort thermique avec des
            techniciens agréés dans l'Hérault.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-4 shadow-lg">
              Devis gratuit
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-4 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
            >
              📞 07 48 29 54 92
            </Button>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-12 border border-white/10 shadow-lg">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
            </div>
            <p className="text-xl font-semibold text-primary mb-2">
              🎉 Offre spéciale : -10% pour les nouveaux clients
            </p>
            <p className="text-slate-200 text-lg">
              Profitez de notre expertise avec une remise exclusive sur votre première intervention
            </p>
          </div>

          {/* Services Icons - Enhanced */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center group">
              <div className="w-20 h-20 bg-accent/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4 border border-accent/30 group-hover:scale-110 transition-transform shadow-md">
                <Snowflake className="w-10 h-10 text-accent" />
              </div>
              <h3 className="font-semibold text-xl mb-2 text-white">Climatisation</h3>
              <p className="text-slate-200 text-center leading-relaxed">
                Installation, entretien et dépannage de systèmes de climatisation
              </p>
            </div>

            <div className="flex flex-col items-center group">
              <div className="w-20 h-20 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4 border border-primary/30 group-hover:scale-110 transition-transform shadow-md">
                <Flame className="w-10 h-10 text-primary" />
              </div>
              <h3 className="font-semibold text-xl mb-2 text-white">Chauffage</h3>
              <p className="text-slate-200 text-center leading-relaxed">
                Pompes à chaleur, entretien et solutions économiques
              </p>
            </div>

            <div className="flex flex-col items-center group">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4 border border-white/30 group-hover:scale-110 transition-transform shadow-md">
                <Wind className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-semibold text-xl mb-2 text-white">Ventilation</h3>
              <p className="text-slate-200 text-center leading-relaxed">
                VMC et optimisation de la qualité de l'air intérieur
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
