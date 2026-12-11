
export default function Hero() {
  return (
    <section className="flex flex-col items-center max-w-3xl mx-auto px-6 py-16 text-center
    ">

      <div className="mb-6">
        <img
          className="rounded-full object-cover w-48 h-48 md:w-64 md:h-64 shadow-lg shrink-0"
          src="/my-photo.jpg"
          alt="Portrait of Aso Kamaran Hussein"
          width="256"
          height="256"
        />
      </div>
      <div className="flex-1">

        <h3 className="text-lg md:text-xl font-mediumtext-[#F4F7FA] mb-4">
          English Teacher · Case Management Professional · Full-Stack Developer
        </h3>
        <h1 className="font-bold text-4xl md:text-5xltext-[#F4F7FA] mb-4">
          Aso Kamaran Hussein
        </h1>

        <p className="text-base md:text-lgtext-[#F4F7FA] leading-relaxed">
          Connecting Education, Psychology, and Technology
        </p>
        
      </div>


    </section>
  )
}
