import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, Star, CheckCircle, Clock, Bike } from 'lucide-react';
import { mockDrivers } from '../data/mock';

const steps = [
  { label: 'Conducteur en route', duration: 3000 },
  { label: 'Conducteur arrivé', duration: 2000 },
  { label: 'Course en cours', duration: 4000 },
  { label: 'Arrivé à destination', duration: 0 },
];

export default function RideTrackingPage() {
  const navigate = useNavigate();
  const driver = mockDrivers[0];
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (currentStep >= steps.length - 1) return;
    const delay = steps[currentStep].duration;
    const t = setTimeout(() => setCurrentStep((s) => s + 1), delay);
    return () => clearTimeout(t);
  }, [currentStep]);

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8 px-4">
      <div className="max-w-lg mx-auto">
        {/* Map simulation */}
        <div className="bg-gray-800 rounded-2xl h-64 mb-6 overflow-hidden relative flex items-center justify-center">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(249,115,22,0.2) 5px, rgba(249,115,22,0.2) 6px)' }} />
          <div className="text-center relative">
            <div className="text-5xl animate-bounce mb-2">🏍️</div>
            <p className="text-gray-300 text-sm">{steps[currentStep].label}</p>
          </div>
        </div>

        {/* Status steps */}
        <div className="bg-gray-800 rounded-2xl p-5 mb-6">
          <h3 className="font-bold mb-4 text-[#F97316]">Suivi de votre course</h3>
          <div className="space-y-3">
            {steps.map((step, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${i <= currentStep ? 'bg-[#F97316]' : 'bg-gray-700'}`}>
                  {i < currentStep ? <CheckCircle size={16} className="text-white" /> : <span className="text-sm font-bold">{i + 1}</span>}
                </div>
                <p className={`text-sm font-medium ${i <= currentStep ? 'text-white' : 'text-gray-500'}`}>{step.label}</p>
                {i === currentStep && currentStep < steps.length - 1 && (
                  <div className="ml-auto w-4 h-4 border-2 border-[#F97316] border-t-transparent rounded-full animate-spin" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Driver info */}
        <div className="bg-gray-800 rounded-2xl p-5 mb-6">
          <div className="flex items-center gap-4">
            <img src={driver.photo} alt={driver.name} className="w-14 h-14 rounded-full border-2 border-[#F97316]" />
            <div className="flex-1">
              <p className="font-bold">{driver.name}</p>
              <p className="text-gray-400 text-sm">{driver.vehicle}</p>
              <div className="flex items-center gap-1 mt-1">
                <Star size={14} className="text-yellow-400 fill-yellow-400" />
                <span className="text-sm font-medium text-yellow-400">{driver.rating}</span>
                <span className="text-gray-500 text-xs">({driver.totalRides} courses)</span>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 bg-[#F97316]/10 text-[#F97316] px-3 py-1.5 rounded-lg text-sm font-mono">
                <Bike size={14} />
                {driver.vehicleNumber}
              </div>
              <button className="flex items-center gap-2 bg-gray-700 px-3 py-1.5 rounded-lg text-sm hover:bg-gray-600 transition-colors">
                <Phone size={14} /> Appeler
              </button>
            </div>
          </div>
        </div>

        {/* Trip info */}
        <div className="bg-gray-800 rounded-2xl p-5 mb-6">
          <div className="flex justify-between text-sm">
            <div className="flex items-center gap-2"><Clock size={14} className="text-[#F97316]" /> Durée estimée</div>
            <span className="font-bold">~12 min</span>
          </div>
          <div className="flex justify-between text-sm mt-3">
            <span className="text-gray-400">Prix de la course</span>
            <span className="font-bold text-[#F97316]">500 FCFA</span>
          </div>
        </div>

        {currentStep === steps.length - 1 && (
          <div className="space-y-3">
            <div className="bg-green-500/20 border border-green-500 rounded-2xl p-4 text-center text-green-400 font-bold">
              ✅ Vous êtes arrivé à destination !
            </div>
            <button onClick={() => navigate('/history')} className="w-full bg-[#F97316] text-white py-3 rounded-xl font-bold hover:bg-[#ea6a08] transition-colors">
              Voir mes courses
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
