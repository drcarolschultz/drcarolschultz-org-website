
import Header from '@/components/header'
import Hero from '@/components/hero'
import ServicesOverview from '@/components/services-overview'
import BooksSection from '@/components/books-section'
import CoursesSection from '@/components/courses-section'
import LicensingSection from '@/components/licensing-section'
import LeadMagnetsSection from '@/components/lead-magnets-section'
import AboutSection from '@/components/about-section'
import WorkInActionSection from '@/components/work-in-action-section'
import ContactSection from '@/components/contact-section'
import Footer from '@/components/footer'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <AboutSection />
      <WorkInActionSection />
      <ServicesOverview />
      <BooksSection />
      <CoursesSection />
      <LicensingSection />
      <LeadMagnetsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
