import { mockRides } from '../data/mock';
import { MapPin, Navigation, Star, CheckCircle, XCircle, Bike } from 'lucide-react';

const statusConfig = {
  completed: { label: 'Terminée', icon: <CheckCircle size={14} />, color: 'text-green-400 bg-green-500/10' },
  cancelled: { label: 'Annulée', icon: <XCircle size={14} />, color: 'text-red-400 bg-red-500/10' },
  in_progress: { label: 'En cours', icon: <Bike size={14} />, color: 'text-yellow-400 bg-yellow-500/10' },
};

export default function RideHistoryPage() {
  const totalSpent = mockRides.filter((r) => r.status === 'completed').reduce((s, r) => s + r.price, 0);

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-2">Mes courses</h1>
        <p className="text-gray-400 mb-6">{mockRides.length} courses — {totalSpent.toLocaleString()} FCFA dépensés</p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Courses', value: mockRides.filter(r => r.status === 'completed').length },
            { label: 'Note moy.', value: (mockRides.filter(r => r.rating).reduce((s, r) => s + (r.rating || 0), 0) / mockRides.filter(r => r.rating).length).toFixed(1) },
            { label: 'Km totaux', value: mockRides.filter(r => r.status === 'completed').reduce((s, r) => s + r.distance, 0).toFixed(1) },
          ].map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-[#F97316]">{s.value}</p>
              <p className="text-gray-400 text-xs mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          {mockRides.map((ride) => {
            const cfg = statusConfig[ride.status];
            return (
              <div key={ride.id} className="bg-gray-800 rounded-xl p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    <img src={ride.driverPhoto} alt="" className="w-10 h-10 rounded-full border border-gray-600 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{ride.driverName}</p>
                      <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                        <MapPin size={11} className="text-[#F97316]" /><span className="truncate">{ride.from}</span>
                        <span>→</span>
                        <Navigation size={11} className="text-green-400" /><span className="truncate">{ride.to}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{new Date(ride.date).toLocaleDateString('fr-FR')} • {ride.distance} km • {ride.duration} min</p>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-bold text-[#F97316]">{ride.price} FCFA</p>
                    <span className={`flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full mt-1 ${cfg.color}`}>
                      {cfg.icon}{cfg.label}
                    </span>
                    {ride.rating && (
                      <div className="flex items-center gap-1 justify-end mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={11} className={i < (ride.rating || 0) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600 fill-gray-600'} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
