
export default function Hero() {
  return (
    <section className="flex items-center gap-8
     flex-col md:flex-row max-w-6xl mx-auto px-6 py-20 justify-between">

        <div className="flex-1">
            <h2 className=" font-bold text-4xl">Aso Kamaran Hussein</h2>
            <h3 className="text-lg">English Teacher · Case Management Professional · Full-Stack Developer</h3>
            <p className="text-gray-600 leading-relaxed">Connecting Education, Innovation, and Impact</p>
        </div>

        <div>
            <img className="rounded-full object-cover w-48 h-48 shadow-lg"
             src="/my-photo.jpg" alt="My Photo" width="200" height="200" />
        </div>
        
    </section>
  )
}
