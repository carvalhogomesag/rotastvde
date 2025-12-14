import React from 'react';
import { Link } from 'react-router-dom';
import { Vehicle } from '../types';
import { Fuel, Settings, MapPin, Euro, CheckCircle2 } from 'lucide-react';

interface VehicleCardProps {
  vehicle: Vehicle;
}

const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-100 flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={vehicle.imageUrl} 
          alt={`${vehicle.make} ${vehicle.model}`} 
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
        />
        {!vehicle.isAvailable && (
          <div className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
            INDISPONÍVEL
          </div>
        )}
        {vehicle.isAvailable && (
           <div className="absolute top-0 right-0 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
           DISPONÍVEL
         </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{vehicle.make} {vehicle.model}</h3>
            <p className="text-sm text-gray-500">{vehicle.year}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-1">
            <Fuel size={14} />
            <span>{vehicle.fuelType}</span>
          </div>
          <div className="flex items-center gap-1">
            <Settings size={14} />
            <span>{vehicle.transmission}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin size={14} />
            <span>{vehicle.location}</span>
          </div>
        </div>

        <div className="space-y-1 mb-4">
          {vehicle.features.slice(0, 2).map((feature, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs text-gray-500">
              <CheckCircle2 size={12} className="text-brand-500" />
              <span>{feature}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500">Desde</span>
            <div className="flex items-center text-brand-700 font-bold text-xl">
              <Euro size={18} />
              {vehicle.pricePerWeek}<span className="text-sm font-normal text-gray-500">/sem</span>
            </div>
          </div>
          <Link 
            to={`/veiculos/${vehicle.id}`}
            className="bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 transition-colors"
          >
            Ver Detalhes
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VehicleCard;