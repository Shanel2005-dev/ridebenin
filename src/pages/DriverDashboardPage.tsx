import { useState } from 'react';
import { mockDrivers, mockRides } from '../data/mock';
import { TrendingUp, Bike, Star, Power } from 'lucide-react';

export default function DriverDashboardPage() {
  const driver = mockDrivers[0];
  const [available, setAvailable] = useState(driver.available);
  const completedRides = mockRides.filter((r) => r.status === 'completed');
  const todayEarnings = completedRides.slice(0, 3).reduce((s, r) => s + r.price, 0);
  const weekEarnings = completedRides.reduce((s, r) => s + r.price, 0);

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Driver card */}
        <div className="bg-gray-800 rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-4">
            <img src={driver.photo} alt={driver.name} className="w-16 h-16 rounded-full border-2 border-[#F97316]" />
            <div className="flex-1">
              <p className="text-xl font-bold">{driver.name}</p>
              <p className="text-gray-400">{driver.vehicle} • {driver.vehicleNumber}</p>
              <div className="flex items-center gap-1 mt-1">
                <Star size={14} className="text-yellow-400 fill-yellow-400" />
                <span className="font-bold text-yellow-400">{driver.rating}</span>
                <span className="text-gray-500 text-sm">({driver.totalRides} courses)</span>
              </div>
            </div>
            <button
              onClick={() => setAvailable(!available)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-colors ${available ? 'bg-green-500/20 text-green-400 border border-green-500' : 'bg-gray-700 text-gray-400'}`}
            >
              <Power size={16} />
              {available ? 'Disponible' : 'Indisponible'}
            </button>
          </div>
        </div>

        {/* Earnings */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-800 rounded-xl p-5">
            <p className="text-gray-400 text-sm mb-1">Gains aujourd'hui</p>
            <p className="text-2xl font-bold text-[#F97316]">{todayEarnings.toLocaleString()} FCFA</p>
            <p className="text-xs text-gray-500 mt-1">3 courses</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-5">
            <p className="text-gray-400 text-sm mb-1">Gains cette semaine</p>
            <p className="text-2xl font-bold text-[#F97316]">{weekEarnings.toLocaleString()} FCFA</p>
            <p className="text-xs text-gray-500 mt-1">{completedRides.length} courses</p>
          </div>
        </div>

        {/* Available rides nearby */}
        <div className="bg-gray-800 rounded-2xl p-5 mb-6">
          <h3 className="font-bold mb-4 flex items-center gap-2"><Bike size={18} className="text-[#F97316]" /> Courses disponibles près de vous</h3>
          {available ? (
            <div className="space-y-3">
              {[
                { from: 'Carrefour Godomey', to: 'Port de Cotonou', price: 600, dist: '5.2 km' },
                { from: 'Akpakpa PK3', to: 'Dantokpa', price: 400, dist: '3.1 km' },
                { from: 'Cadjehoun', to: 'Fidjrossè', price: 700, dist: '6.0 km' },
              ].map((r, i) => (
                <div key={i} className="bg-gray-700 rounded-xl p-4 flex items-center gap-4">
                  <div className="flex-1">
                    <p className="text-sm font-medium">{r.from} → {r.to}</p>
                    <p className="text-xs text-gray-400">{r.dist}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#F97316]">{r.price} FCFA</p>
                    <button className="text-xs bg-[#F97316] text-white px-3 py-1 rounded-lg mt-1 hover:bg-[#ea6a08] transition-colors">Accepter</button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Power size={32} className="mx-auto mb-2 opacity-40" />
              <p>Passez en mode Disponible pour voir les courses</p>
            </div>
          )}
        </div>

        {/* Weekly chart */}
        <div className="bg-gray-800 rounded-2xl p-5">
          <h3 className="font-bold mb-4 flex items-center gap-2"><TrendingUp size={18} className="text-[#F97316]" /> Gains de la semaine</h3>
          <div className="flex items-end gap-2 h-24">
            {[
              { day: 'Lun', amount: 1500 },
              { day: 'Mar', amount: 2200 },
              { day: 'Mer', amount: 1800 },
              { day: 'Jeu', amount: 2800 },
              { day: 'Ven', amount: 3200 },
              { day: 'Sam', amount: 4100 },
              { day: 'Dim', amount: 2600 },
            ].map((d, i) => {
              const maxH = 4100;
              const h = (d.amount / maxH) * 80;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full bg-[#F97316] rounded-t-sm" style={{ height: `${h}px` }} />
                  <span className="text-xs text-gray-400">{d.day}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
