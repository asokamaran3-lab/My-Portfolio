import React from 'react'

export default function ProfessionalField({title, description, icon: Icon}) {
  return (
    <div className=" p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 bg-[#132B43]">
        <div className="mb-4 inline-flex rounded-lg bg-[#23496C] p-3 text-[#68B1FF]">
  <Icon size={22} aria-hidden="true" />
</div>
        <h2 className="text-xl font-bold text-white mb-3">{title}</h2>
        <p className=" leading-relaxed text-[#B8C7D6]">{description}</p>
    </div>
  )
}
