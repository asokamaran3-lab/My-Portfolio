
export default function CourseCard({title, description, price, features}) {
  return (
    <div className="border border-gray-300 rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-300">
        <h2 className="text-xl font-bold mb-2">{title}</h2>
        <p className="text-gray-600 mb-2">{description}</p>
        <p className="text-lg font-bold">Price: {price}</p>
        
{features && (
  <div className="mt-4">
    <h3 className="font-bold mb-2">Course Features:</h3>

    <ul className="space-y-3">
      {features.map((feature) => (
        <li key={feature.text} className="flex items-start gap-2 text-gray-600">
          <span>{feature.icon}</span>
          <span>{feature.text}</span>
        </li>
      ))}
    </ul>
  </div>
)}
  

    </div>
  )
}


