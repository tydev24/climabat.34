import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { GalleryTestimonials } from "@/components/gallery-testimonials"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection className="mt-16" />
      <ServicesSection />
      <GalleryTestimonials />
      <ContactSection />
      <Footer />
    </main>
  )
}
