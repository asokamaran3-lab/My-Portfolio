import React from 'react'

export default function ServiceCard({ title, description }) {
  return (
    <div className="bg-[#132B43] p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="leading-relaxed text-[#B8C7D6]">{description}</p>
    </div>
  )
}
