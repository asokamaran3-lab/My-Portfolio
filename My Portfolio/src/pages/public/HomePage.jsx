
import Header from "../../components/Header";
import Hero from "../../components/Hero";
import ProfessionalField from "../../components/ProfessionalField";
import AboutSection from "../../components/AboutSection";
import ServicesSection from "../../components/ServicesSection";

export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Professional Fields Section */}
        <section className="max-w-6xl mx-auto px-6 pb-20">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
            My Professional Fields
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ProfessionalField
              title="English Teacher"
              description="Dedicated to fostering a love for literature and language."
            />

            <ProfessionalField
              title="Case Management Professional"
              description="Skilled in organizing and managing complex cases with attention to detail."
            />

            <ProfessionalField
              title="Full-Stack Developer"
              description="Proficient in building scalable web applications from frontend to backend."
            />
          </div>
        </section>

        {/* About Section */}
        <AboutSection />

        {/* Services Section */}
        <ServicesSection />
      </main>
    </>
  );
}
