import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Snowflake, Flame, Wind, Settings, Shield, Clock, CheckCircle, Wrench, Thermometer } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: Snowflake,
      title: "Climatisation",
      description: "Solutions complètes de climatisation pour votre confort",
      color: "text-accent",
      bgColor: "bg-accent/10",
      services: [
        "Installation de climatisation",
        "Mise en service par technicien agréé",
        "Entretien régulier et nettoyage des unités",
        "Dépannage et diagnostic de pannes",
        "Conseil sur le choix d'un système adapté",
      ],
    },
    {
      icon: Flame,
      title: "Chauffage",
      description: "Systèmes de chauffage économiques et écologiques",
      color: "text-primary",
      bgColor: "bg-primary/10",
      services: [
        "Installation de pompes à chaleur AIR/AIR ou AIR/EAU",
        "Mise en service et réglages de performance",
        "Entretien annuel",
        "Dépannage et préparation de chauffage",
        "Solutions économiques et écologiques",
      ],
    },
    {
      icon: Wind,
      title: "Ventilation",
      description: "Optimisation de la qualité de l'air intérieur",
      color: "text-slate-600",
      bgColor: "bg-slate-100",
      services: [
        "Installation de VMC (simple flux, double flux)",
        "Optimisation de la qualité de l'air intérieur",
        "Solutions sur mesure pour locaux",
        "Maintenance et nettoyage des systèmes",
        "Diagnostic de performance énergétique",
      ],
    },
  ]

  const advantages = [
    {
      icon: Shield,
      title: "Techniciens Agréés",
      description: "Tous nos techniciens sont certifiés et agréés pour garantir un service professionnel",
    },
    {
      icon: Clock,
      title: "Intervention Rapide",
      description: "Dépannage d'urgence et interventions programmées selon vos disponibilités",
    },
    {
      icon: Settings,
      title: "Solutions Sur Mesure",
      description: "Chaque installation est adaptée à vos besoins spécifiques et à votre budget",
    },
    {
      icon: CheckCircle,
      title: "Garantie Qualité",
      description: "Tous nos travaux sont garantis avec un suivi post-installation",
    },
  ]

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Nos Services</Badge>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            Expertise Complète en CVC
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            De l'installation au dépannage, nous couvrons tous vos besoins en chauffage, ventilation et climatisation
            avec des solutions professionnelles et durables.
          </p>
        </div>

        {/* Main Services */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <Card
                key={index}
                className="border-2 hover:border-primary/20 transition-all duration-300 hover:shadow-professional animate-slide-up group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="text-center">
                  <div
                    className={`w-16 h-16 ${service.bgColor} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md`}
                  >
                    <IconComponent className={`w-8 h-8 ${service.color}`} />
                  </div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {service.services.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full mt-6 bg-primary hover:bg-primary/90 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
                    Demander un devis
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Why Choose Us */}
        <div className="bg-gradient-to-br from-white to-blue-50/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl border border-blue-200/50 animate-scale-in">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 text-balance">
              Pourquoi Choisir Climabat.34 ?
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Notre expertise et notre engagement qualité font la différence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => {
              const IconComponent = advantage.icon
              return (
                <div key={index} className="text-center group">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold text-lg mb-2">{advantage.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{advantage.description}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Emergency Service */}
        <div className="mt-16 bg-gradient-to-r from-primary to-primary/90 rounded-3xl p-8 md:p-12 text-center text-white shadow-professional animate-fade-in">
          <div className="flex items-center justify-center mb-4">
            <Wrench className="w-8 h-8 mr-3 animate-pulse" />
            <Thermometer className="w-8 h-8" />
          </div>
          <h3 className="text-2xl md:text-3xl font-bold mb-4 text-balance">Service d'Urgence 7j/7</h3>
          <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto text-pretty leading-relaxed">
            Panne de chauffage ou de climatisation ? Notre équipe intervient rapidement pour rétablir votre confort
            thermique.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="text-lg px-8 shadow-md hover:shadow-lg transition-all duration-300"
            >
              📞 Appeler maintenant : 07 48 29 54 92
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 border-white text-white hover:bg-white hover:text-primary bg-transparent shadow-md hover:shadow-lg transition-all duration-300"
            >
              Demande d'intervention
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
