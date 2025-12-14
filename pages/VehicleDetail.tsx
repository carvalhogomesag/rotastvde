import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_VEHICLES } from '../constants';
import { ArrowLeft, Check, Euro, Calendar, MapPin, Fuel, Shield, ArrowRight } from 'lucide-react';

const VehicleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const vehicle = MOCK_VEHICLES.find(v => v.id === id);
  const [showForm, setShowForm] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);

  if (!vehicle) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Viatura não encontrada</h2>
        <Link to="/veiculos" className="text-brand-600 hover:underline flex items-center gap-2">
          <ArrowLeft size={16} /> Voltar à lista
        </Link>
      </div>
    );
  }

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setFormSuccess(true);
    }, 1000);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/veiculos" className="inline-flex items-center text-gray-500 hover:text-brand-600 mb-6 transition-colors">
          <ArrowLeft size={16} className="mr-2" />
          Voltar às Viaturas
        </Link>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Image Section */}
            <div className="h-64 lg:h-auto bg-gray-200 relative">
              <img 
                src={vehicle.imageUrl} 
                alt={`${vehicle.make} ${vehicle.model}`} 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                 <span className={`px-4 py-2 rounded-lg text-sm font-bold shadow-sm ${vehicle.isAvailable ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                   {vehicle.isAvailable ? 'Disponível Agora' : 'Indisponível'}
                 </span>
              </div>
            </div>

            {/* Content Section */}
            <div className="p-8 lg:p-12">
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{vehicle.make} {vehicle.model}</h1>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1"><MapPin size={16} /> {vehicle.location}</span>
                  <span className="flex items-center gap-1"><Calendar size={16} /> Ano {vehicle.year}</span>
                  <span className="flex items-center gap-1"><Fuel size={16} /> {vehicle.fuelType}</span>
                </div>
              </div>

              <div className="bg-brand-50 rounded-xl p-6 mb-8 border border-brand-100">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Valor Semanal</span>
                  <span className="text-3xl font-bold text-brand-700">{vehicle.pricePerWeek}€</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500">Caução</span>
                  <span className="font-semibold text-gray-700">{vehicle.deposit}€</span>
                </div>
                <p className="text-xs text-gray-500 mt-2 text-center">*Valores com IVA incluído</p>
              </div>

              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-3">Incluído no aluguer:</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {vehicle.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                      <Check size={16} className="text-green-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                     <Check size={16} className="text-green-500 flex-shrink-0" />
                     Limite KM generoso
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                     <Check size={16} className="text-green-500 flex-shrink-0" />
                     Viatura de Substituição
                  </li>
                </ul>
              </div>

              {!showForm ? (
                <button 
                  onClick={() => setShowForm(true)}
                  disabled={!vehicle.isAvailable}
                  className="w-full bg-brand-600 hover:bg-brand-700 disabled:bg-gray-300 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all flex justify-center items-center gap-2"
                >
                  {vehicle.isAvailable ? 'Reservar Viatura' : 'Indisponível de Momento'}
                  {vehicle.isAvailable && <ArrowRight size={20} />}
                </button>
              ) : !formSuccess ? (
                <form onSubmit={handleReserve} className="space-y-4 bg-gray-50 p-6 rounded-xl border border-gray-200 animate-fade-in">
                  <h3 className="font-bold text-gray-900 mb-4">Pedido de Reserva</h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                    <input required type="text" className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-brand-500 outline-none" placeholder="João Silva" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Telemóvel</label>
                    <input required type="tel" className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-brand-500 outline-none" placeholder="910 000 000" />
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Possui Conta TVDE?</label>
                     <select className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-brand-500 outline-none">
                       <option>Sim, ativa</option>
                       <option>Em processo de ativação</option>
                       <option>Ainda não</option>
                     </select>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button type="button" onClick={() => setShowForm(false)} className="flex-1 bg-white border border-gray-300 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-50">Cancelar</button>
                    <button type="submit" className="flex-1 bg-brand-600 text-white py-2 rounded-lg font-bold hover:bg-brand-700">Enviar Pedido</button>
                  </div>
                </form>
              ) : (
                <div className="bg-green-50 border border-green-200 p-6 rounded-xl text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Check size={24} className="text-green-600" />
                  </div>
                  <h3 className="text-lg font-bold text-green-800 mb-2">Pedido Recebido!</h3>
                  <p className="text-green-700 text-sm">A nossa equipa entrará em contacto consigo brevemente para formalizar o aluguer.</p>
                  <button onClick={() => {setShowForm(false); setFormSuccess(false);}} className="mt-4 text-sm text-green-800 font-medium underline">Fechar</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetail;