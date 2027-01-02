
type CardProps = {
    title: string
    description: string
    icon: string
    action: string
  }
  
  function Card({ title, description, icon, action }: CardProps) {
    return (
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition">
        <div className="text-4xl mb-4">{icon}</div>
  
        <h3 className="text-xl font-bold text-gray-900">
          {title}
        </h3>
  
        <p className="text-gray-600 mt-2">
          {description}
        </p>
  
        <button className="mt-5 text-blue-700 font-semibold hover:text-blue-900">
          {action} →
        </button>
      </div>
    )
  }
  
  export default Card
  