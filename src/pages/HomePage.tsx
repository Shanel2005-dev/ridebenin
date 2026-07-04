import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Navigation, Bike, Clock, CreditCard, Car } from 'lucide-react';
import { pricingZones, cotonouZones, mockDrivers } from '../data/mock';

export default function HomePage() {
  const navigate = useNavigate();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const estimate = pricingZones.find((z) =>
    (z.from.toLowerCase().includes(from.toLowerCase()) || from.toLowerCase().includes(z.from.toLowerCase())) &&
    (z.to.toLowerCase().includes(to.toLowerCase()) || to.toLowerCase().includes(z.to.toLowerCase()))
  ) || (from && to ? { estimatedPrice: 350, estimatedDistance: 3.2, estimatedDuration: 10 } : null);

  const availableDrivers = mockDrivers.filter((d) => d.available);

  const handleOrder = () => {
    if (from && to) navigate('/tracking');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[620px] flex items-center">
        <img src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1400&q=90" alt="Hero" className="absolute inset-0 w-full h-full object-cover object-center" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,rgba(50,15,0,0.86)0%,rgba(90,30,0,0.70)60%,rgba(35,10,0,0.62)100%)' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center text-white w-full">
          <div className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold mb-7 uppercase tracking-widest" style={{ backgroundColor:'rgba(255,255,255,0.12)', border:'1px solid rgba(255,255,255,0.28)', color:'rgba(255,255,255,0.92)' }}>
            <Car size={13} /> Transport à la demande au Bénin
          </div>
          <h1 className="font-extrabold leading-tight tracking-tight mb-5 drop-shadow-xl" style={{ fontSize:'clamp(2.6rem,6vw,4rem)', textShadow:'0 2px 24px rgba(0,0,0,0.6)' }}>
            Votre trajet,<br /><span style={{ color:'#fb923c' }}>en toute simplicité</span>
          </h1>
          <p className="text-lg md:text-xl mb-10 leading-relaxed max-w-2xl mx-auto" style={{ color:'rgba(255,255,255,0.82)', textShadow:'0 1px 8px rgba(0,0,0,0.6)' }}>
            Réservez un chauffeur en quelques secondes. Suivi GPS en temps réel, tarifs transparents, conducteurs vérifiés.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <Link to="/" className="font-bold px-8 py-4 rounded-xl transition-all hover:scale-105" style={{ backgroundColor:'#fb923c', color:'#fff', boxShadow:'0 8px 30px rgba(0,0,0,0.3)' }}>Réserver un trajet</Link>
            <Link to="/driver" className="font-semibold px-8 py-4 rounded-xl transition-all hover:bg-white/20" style={{ border:'2px solid rgba(255,255,255,0.45)', color:'#fff', backdropFilter:'blur(8px)', backgroundColor:'rgba(255,255,255,0.08)' }}>Devenir conducteur</Link>
          </div>
          <div className="flex flex-wrap justify-center gap-8 md:gap-14">
            {[{val:'500+',lbl:'Conducteurs actifs'},{val:'3 min',lbl:'Temps moyen attente'},{val:'6',lbl:'Villes couvertes'},{val:'24/7',lbl:'Disponible'}].map(({val,lbl})=>(
              <div key={lbl} className="text-center"><p className="text-3xl font-extrabold drop-shadow" style={{color:'#fb923c'}}>{val}</p><p className="text-sm font-medium mt-0.5" style={{color:'rgba(255,255,255,0.65)'}}>{lbl}</p></div>
            ))}
          </div>
        </div>
      </section>
      {/* Map simulation */}
      <div className="relative h-64 bg-gradient-to-br from-gray-800 to-gray-700 overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 30px, rgba(249,115,22,0.1) 30px, rgba(249,115,22,0.1) 31px), repeating-linear-gradient(90deg, transparent, transparent 30px, rgba(249,115,22,0.1) 30px, rgba(249,115,22,0.1) 31px)' }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl mb-2">🗺️</div>
            <p className="text-gray-300 text-sm">Carte de Cotonou</p>
            <p className="text-gray-500 text-xs">{availableDrivers.length} conducteurs disponibles</p>
          </div>
        </div>
        {/* Driver dots */}
        {availableDrivers.map((d, i) => (
          <div key={d.id} className="absolute w-3 h-3 bg-[#F97316] rounded-full border-2 border-white animate-pulse"
            style={{ left: `${20 + i * 15}%`, top: `${30 + (i % 3) * 20}%` }} />
        ))}
      </div>

      {/* Order panel */}
      <div className="max-w-lg mx-auto px-4 -mt-6 relative z-10">
        <div className="bg-gray-800 rounded-2xl shadow-xl p-6 space-y-4">
          <h2 className="font-bold text-lg text-white">Commander un Zémidjan</h2>

          <div className="space-y-3">
            <div className="relative">
              <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#F97316]" />
              <select
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                className="w-full bg-gray-700 text-white pl-10 pr-4 py-3 rounded-xl border border-gray-600 focus:outline-none focus:border-[#F97316]"
              >
                <option value="">Point de départ</option>
                {cotonouZones.map((z) => <option key={z} value={z}>{z}</option>)}
              </select>
            </div>

            <div className="relative">
              <Navigation size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-green-400" />
              <select
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="w-full bg-gray-700 text-white pl-10 pr-4 py-3 rounded-xl border border-gray-600 focus:outline-none focus:border-[#F97316]"
              >
                <option value="">Destination</option>
                {cotonouZones.filter((z) => z !== from).map((z) => <option key={z} value={z}>{z}</option>)}
              </select>
            </div>
          </div>

          {estimate && (
            <div className="bg-gray-700 rounded-xl p-4 space-y-2">
              <p className="text-sm text-gray-400">Estimation</p>
              <div className="flex justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <Clock size={14} className="text-[#F97316]" />
                  <span>{estimate.estimatedDuration} min</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Bike size={14} className="text-[#F97316]" />
                  <span>{estimate.estimatedDistance} km</span>
                </div>
                <div className="flex items-center gap-2">
                  <CreditCard size={14} className="text-[#F97316]" />
                  <span className="font-bold text-[#F97316] text-lg">{estimate.estimatedPrice} FCFA</span>
                </div>
              </div>
            </div>
          )}

          <button
            onClick={handleOrder}
            disabled={!from || !to}
            className="w-full bg-[#F97316] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#ea6a08] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {from && to ? 'Commander maintenant' : 'Sélectionner départ & destination'}
          </button>
        </div>

        {/* Available drivers */}
        <div className="mt-6">
          <h3 className="font-bold text-gray-300 mb-3">Conducteurs disponibles ({availableDrivers.length})</h3>
          <div className="space-y-3">
            {availableDrivers.map((d) => (
              <div key={d.id} className="bg-gray-800 rounded-xl p-4 flex items-center gap-4">
                <img src={d.photo} alt={d.name} className="w-12 h-12 rounded-full border-2 border-[#F97316]" />
                <div className="flex-1">
                  <p className="font-bold">{d.name}</p>
                  <p className="text-gray-400 text-xs">{d.vehicle} • {d.vehicleNumber}</p>
                </div>
                <div className="text-right">
                  <p className="text-[#F97316] font-bold">⭐ {d.rating}</p>
                  <p className="text-gray-400 text-xs">{d.totalRides} courses</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
