import React, { useState } from 'react';
import VehicleCard from '../components/VehicleCard';
import { MOCK_VEHICLES } from '../constants';
import { Filter } from 'lucide-react';

const Vehicles: React.FC = () => {
  const [filterFuel, setFilterFuel] = useState<string>('all');
  const [filterLocation, setFilterLocation] = useState<string>('all');

  const filteredVehicles = MOCK_VEHICLES.filter(vehicle => {
    const matchesFuel = filterFuel === 'all' || vehicle.fuelType === filterFuel;
    const matchesLocation = filterLocation === 'all' || vehicle.location === filterLocation;
    return matchesFuel && matchesLocation;
  });

  const uniqueLocations = Array.from(new Set(MOCK_VEHICLES.map(v => v.location)));

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">A Nossa Frota</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Escolha a viatura que melhor se adapta à sua estratégia. Temos opções a Gasóleo, Híbridos e Elétricos para maximizar a sua rentabilidade nas plataformas.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-8 flex flex-col md:flex-row gap-4 items-center">
          <div className="flex items-center gap-2 text-gray-500 mr-2">
            <Filter size={20} />
            <span className="font-medium">Filtrar por:</span>
          </div>
          
          <select 
            className="w-full md:w-auto p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-brand-500 outline-none"
            value={filterFuel}
            onChange={(e) => setFilterFuel(e.target.value)}
          >
            <option value="all">Todos os Combustíveis</option>
            <option value="Gasóleo">Gasóleo</option>
            <option value="Híbrido">Híbrido</option>
            <option value="Elétrico">Elétrico</option>
          </select>

          <select 
             className="w-full md:w-auto p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-brand-500 outline-none"
             value={filterLocation}
             onChange={(e) => setFilterLocation(e.target.value)}
          >
            <option value="all">Todas as Localizações</option>
            {uniqueLocations.map(loc => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>

          <span className="ml-auto text-sm text-gray-500">
            {filteredVehicles.length} viaturas encontradas
          </span>
        </div>

        {/* Grid */}
        {filteredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVehicles.map(vehicle => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">Não encontrámos viaturas com os filtros selecionados.</p>
            <button 
              onClick={() => {setFilterFuel('all'); setFilterLocation('all');}}
              className="mt-4 text-brand-600 hover:text-brand-800 font-medium"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Vehicles;