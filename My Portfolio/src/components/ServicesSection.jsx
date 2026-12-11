
import ServiceCard from './ServiceCard'

export default function ServicesSection() {
  return (
    <section id="services" className="max-w-6xl mx-auto px-6 py-20">

      <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
        My Services
      </h2>

      <p className="text-[#B8C7D6] leading-relaxed text-center max-w-3xl mx-auto mb-12">
        I offer a range of professional services across English language education, case management, and full-stack development. From English and IELTS instruction to professional case management support and modern web application development, my goal is to provide practical solutions that create meaningful value.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
        <ServiceCard
          title="English Teaching"
          description="Dedicated to fostering a love for literature and language."
        />

        <ServiceCard
          title="Case Management"
          description="Skilled in organizing and managing complex cases with attention to detail."
        />

        <ServiceCard
          title="Web Development"
          description="Proficient in building scalable web applications from frontend to backend."
        />
      </div>

    </section>
  )
}
