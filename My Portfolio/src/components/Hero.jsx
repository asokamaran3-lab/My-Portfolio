
export default function Hero() {
  return (
    <section className="flex items-center gap-8 flex-col md:flex-row max-w-6xl mx-auto px-6 py-24 justify-between text-center md:text-left">

      <div className="flex-1">
        <h1 className="font-bold text-4xl md:text-5xl text-gray-900 mb-4">
          Aso Kamaran Hussein
        </h1>

        <h3 className="text-lg md:text-xl font-medium text-gray-700 mb-4">
          English Teacher · Case Management Professional · Full-Stack Developer
        </h3>

        <p className="text-base md:text-lg text-gray-600 leading-relaxed">
          Connecting Education, Innovation, and Impact
        </p>
      </div>

      <div>
        <img
          className="rounded-full object-cover w-48 h-48 md:w-64 md:h-64 shadow-lg shrink-0"
          src="/my-photo.jpg"
          alt="Portrait of Aso Kamaran Hussein"
          width="256"
          height="256"
        />
      </div>

    </section>
  )
}
