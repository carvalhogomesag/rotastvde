import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-white text-lg font-bold mb-4">Rotas TVDE</h3>
            <p className="text-sm leading-relaxed mb-4">
              A sua parceira de confiança para aluguer de viaturas TVDE em Portugal. 
              Soluções flexíveis para motoristas Uber e Bolt.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-brand-400 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-brand-400 transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Navegação</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/veiculos" className="hover:text-white transition-colors">Viaturas Disponíveis</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Dicas para Motoristas</Link></li>
              <li><Link to="/contactos" className="hover:text-white transition-colors">Contactos</Link></li>
              <li><Link to="/login" className="hover:text-white transition-colors">Portal do Proprietário</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contactos</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 text-brand-500" />
                <span>Av. da Liberdade, Lisboa<br/>Portugal</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-brand-500" />
                <span>+351 910 000 000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-brand-500" />
                <span>geral@rotastvde.pt</span>
              </li>
            </ul>
          </div>

          {/* SEO Keywords Area (Subtle) */}
          <div>
            <h4 className="text-white font-semibold mb-4">Pesquisas Populares</h4>
            <div className="flex flex-wrap gap-2 text-xs text-gray-500">
              <span>Aluguer TVDE Lisboa</span>
              <span>•</span>
              <span>Carros Uber Porto</span>
              <span>•</span>
              <span>Alugar Bolt Sem Fidelização</span>
              <span>•</span>
              <span>Viaturas Híbridas TVDE</span>
              <span>•</span>
              <span>Rent-a-car TVDE Portugal</span>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Rotas TVDE. Todos os direitos reservados.</p>
          <p className="mt-2">Arquitetura recomendada para Google Cloud (Firebase Hosting & Firestore).</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;