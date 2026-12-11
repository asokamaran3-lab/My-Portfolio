import ContactSection from "../../components/ContactSection";
import Hero from "../../components/Hero";
import ProfessionalField from "../../components/ProfessionalField";
import ServicesSection from "../../components/ServicesSection";
import { BookOpen, Handshake, CodeXml } from "lucide-react";

export default function HomePage() {
  return (
    <>
  
      <main className="min-h-screen bg-[#0B1F33] text-white">
        {/* Hero Section */}
        <Hero />

        {/* Professional Fields Section */}
        <section className="max-w-6xl mx-auto px-6 pb-20">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
            My Professional Fields
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ProfessionalField
              icon={BookOpen}
              title="English Teacher"
              description="Helping learners grow with confidence."
            />

            <ProfessionalField
            icon={Handshake}
              title="Case Management Professional"
              description="Connecting people with the support they need."
            />

            <ProfessionalField
              icon={CodeXml}
              title="Full-Stack Developer"
              description="Building useful web apps from idea to launch."
            />
          </div>
        </section>

   

        {/* Services Section */}
        <ServicesSection />
        <ContactSection />
      </main>
    </>
  );
}
