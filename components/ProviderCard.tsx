import { Star, Home, Building } from 'lucide-react'

export default function ProviderCard({ provider, onBook }: { provider: any; onBook: () => void }) {
  const Icon = provider.type === 'Home-based' ? Home : Building
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h4 className="text-xl font-semibold">{provider.name}</h4>
          <p className="text-green-600 font-medium flex items-center gap-1 mt-1">
            <Icon className="w-4 h-4" /> {provider.type}
          </p>
          <p className="text-gray-500 text-sm">{provider.location}</p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 text-yellow-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="font-medium">{provider.rating}</span>
          </div>
          <p className="text-sm text-gray-500">({provider.reviews})</p>
        </div>
      </div>
      
      <p className="text-gray-600 mb-4">{provider.bio}</p>
      
      <div className="text-sm text-gray-600 mb-4">
        <p>Ages: {provider.ages}</p>
        <p>Capacity: {provider.capacity} children</p>
      </div>
      
      <div className="flex justify-between items-center">
        <div>
          <p className="text-2xl font-bold text-green-600">${provider.rate}<span className="text-sm font-normal text-gray-500">/hr</span></p>
        </div>
        <button
          onClick={onBook}
          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
        >
          Request Spot
        </button>
      </div>
    </div>
  )
}
