import React from 'react'

export default function ProfessionalField({title, description}) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
        <h2 className="text-xl font-bold text-gray-900 mb-3">{title}</h2>
        <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  )
}
