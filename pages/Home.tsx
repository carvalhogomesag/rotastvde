import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Banknote, Car, Clock } from 'lucide-react';
import VehicleCard from '../components/VehicleCard';
import { MOCK_VEHICLES } from '../constants';

const Home: React.FC = () => {
  // Take first 3 vehicles for display
  const featuredVehicles = MOCK_VEHICLES.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-brand-900 py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=1600" 
            alt="Lisbon Street" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2">
            <h1 className="text-4xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
              Alugue a Viatura Ideal para <span className="text-brand-400">TVDE</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
              Comece a faturar hoje nas plataformas Uber e Bolt. Viaturas prontas, com seguro incluído e manutenção total. Sem burocracias.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link 
                to="/veiculos" 
                className="bg-brand-500 hover:bg-brand-600 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-lg hover:shadow-brand-500/30 flex items-center justify-center gap-2"
              >
                Ver Carros Disponíveis
                <ArrowRight size={20} />
              </Link>
              <Link 
                to="/contactos" 
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-xl text-lg font-semibold transition-all backdrop-blur-sm"
              >
                Falar com a Equipa
              </Link>
            </div>
          </div>
          {/* Hero Image/Graphic */}
          <div className="lg:w-1/2 mt-12 lg:mt-0 lg:pl-12">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
               <div className="bg-white rounded-xl p-4 shadow-lg">
                 <div className="flex justify-between items-center mb-4">
                   <div className="flex items-center gap-3">
                     <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                       <Banknote size={20} />
                     </div>
                     <div>
                       <p className="font-bold text-gray-800">Ganhos Semanais</p>
                       <p className="text-xs text-gray-500">Estimativa média</p>
                     </div>
                   </div>
                   <span className="text-green-600 font-bold text-xl">+800€</span>
                 </div>
                 <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                   <div className="bg-green-500 w-3/4 h-full rounded-full"></div>
                 </div>
                 <p className="text-xs text-gray-500 mt-2">Com uma viatura eficiente a Gasóleo ou Elétrica.</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition (SEO Content) */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Porquê escolher a Rotas TVDE?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Simplificamos o processo de aluguer para que se possa focar apenas em conduzir e ganhar dinheiro.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
              <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-lg flex items-center justify-center mb-4">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Tudo Incluído</h3>
              <p className="text-gray-600">
                O valor semanal inclui seguro TVDE para transporte de passageiros, manutenção preventiva e corretiva, pneus e IUC.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
              <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-lg flex items-center justify-center mb-4">
                <Clock size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Entrega Imediata</h3>
              <p className="text-gray-600">
                Viaturas prontas a trabalhar. Entregamos a declaração para a plataforma (Uber/Bolt) na hora do levantamento.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
              <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-lg flex items-center justify-center mb-4">
                <Car size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Frota Diversificada</h3>
              <p className="text-gray-600">
                Desde viaturas económicas a gasóleo até elétricos para as categorias Green e Comfort.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Viaturas em Destaque</h2>
              <p className="text-gray-600 mt-2">Os carros preferidos pelos motoristas em Portugal.</p>
            </div>
            <Link to="/veiculos" className="hidden sm:flex items-center text-brand-600 font-semibold hover:text-brand-700">
              Ver Toda a Frota <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredVehicles.map(vehicle => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
          
          <div className="mt-8 sm:hidden text-center">
             <Link to="/veiculos" className="text-brand-600 font-semibold hover:text-brand-700">
              Ver Toda a Frota &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-brand-700 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Tem viatura própria parada?</h2>
          <p className="text-brand-100 text-lg mb-8 max-w-2xl mx-auto">
            Rentabilize o seu ativo. Se é proprietário de uma viatura TVDE e quer colocá-la a render sem dores de cabeça, fale connosco.
          </p>
          <Link 
            to="/contactos" 
            className="bg-white text-brand-700 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors inline-block"
          >
            Parceria para Proprietários
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;