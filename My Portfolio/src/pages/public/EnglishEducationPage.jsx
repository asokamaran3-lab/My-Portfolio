import CourseCard from "../../components/CourseCard";

export default function EnglishEducationPage() {


  return (
    
        <main>
            <section className="max-w-6xl mx-auto px-6 py-20">
                <h1 className="text-3xl md:text-4xl font-bold text-center mb-6">English Education</h1>
                <p className="text-gray-600 leading-relaxed text-base md:text-lg max-w-3xl mx-auto text-center">With over 11 years of experience in English language teaching, I have taught students at both language institutes and universities. I currently work as a Staff Manager at Sunrise Institute. I offer personalized English language courses for learners at all six levels, from Starter to Advanced, as well as Academic and General IELTS preparation. My goal is to help students develop practical communication skills and achieve their personal, academic, and professional language goals.</p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto py-10 px-6">
                <CourseCard 
                title="General English"
                description="Private online English lessons covering six levels, from Starter to Advanced, using Face2Face textbooks. Three sessions per week, one hour per session, through live audio calls."
                features={[
                    { icon: "📚", text: "Six levels: Starter to Advanced" },
                    { icon: "📖", text: "Face2Face textbooks" },
                    { icon: "📖", text: "Reading" },
                    { icon: "✍️", text: "Writing" },
                    { icon: "🎧", text: "Listening" },
                    { icon: "🗣️", text: "Speaking" },
                    { icon: "🇬🇧", text: "British accent and pronunciation" },
                    { icon: "💻", text: "Private online lessons via live audio calls" },
                    { icon: "⏰", text: "Three sessions per week, one hour per session" }
                ]}
                price="$300/month" />
                <CourseCard 
                title="IELTS Preparation"
                description="Private online Academic and General IELTS preparation covering Reading, Writing, Listening, and Speaking. Three sessions per week, one hour per session, through live audio calls."
                features={[
                    { icon: "🎓", text: "Academic IELTS" },
                    { icon: "🌍", text: "General IELTS" },
                    { icon: "📖", text: "Reading, Writing, Listening, and Speaking" },
                    { icon: "📅", text: "One-month course" },
                    { icon: "💻", text: "Private online lessons via live audio calls" },
                    { icon: "⏰", text: "Three sessions per week, one hour per session" }
                ]}
                price="$300/month" />
               
            </section>

              {/* Policies */}
    <section className="max-w-6xl mx-auto px-6 py-16">
    <h2 className="text-2xl md:text-3xl font-bold text-center mb-3">
  Course Policies
</h2>
    <p className="text-gray-600 text-center max-w-2xl mx-auto mb-8">Please read our course policies before enrolling.</p>
    <ul className="max-w-3xl mx-auto list-disc pl-5 space-y-4">
      <li className="flex items-start gap-3 text-gray-600"> All courses are conducted online via live audio calls.</li>
      <li className="flex items-start gap-3 text-gray-600"> Payment is due at the beginning of each month for ongoing courses.</li>
      <li className="flex items-start gap-3 text-gray-600"> Refunds are not available for missed sessions or cancellations.</li>
      <li className="flex items-start gap-3 text-gray-600"> No Discounts Available</li>
    </ul>

    </section>
        </main>
    
  )
}
