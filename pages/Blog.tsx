import React from 'react';
import { BLOG_POSTS, SEO_KEYWORDS } from '../constants';
import { Calendar, User } from 'lucide-react';

const Blog: React.FC = () => {
  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Blog & Dicas TVDE</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Informação essencial para motoristas e parceiros. Mantenha-se atualizado sobre legislação, manutenção e rentabilidade no setor.
          </p>
        </div>

        {/* Blog Posts List */}
        <div className="grid gap-12 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article key={post.id} className="flex flex-col overflow-hidden rounded-lg shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
              <div className="flex-shrink-0">
                <img className="h-48 w-full object-cover" src={post.imageUrl} alt={post.title} />
              </div>
              <div className="flex flex-1 flex-col justify-between bg-white p-6">
                <div className="flex-1">
                  <p className="text-sm font-medium text-brand-600">
                    <a href="#" className="hover:underline">Dicas & Guias</a>
                  </p>
                  <a href="#" className="mt-2 block">
                    <p className="text-xl font-semibold text-gray-900">{post.title}</p>
                    <p className="mt-3 text-base text-gray-500 line-clamp-3">{post.excerpt}</p>
                  </a>
                </div>
                <div className="mt-6 flex items-center">
                  <div className="flex-shrink-0">
                    <span className="sr-only">Autor</span>
                    <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                        <User size={20} />
                    </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">
                      <a href="#" className="hover:underline">Equipa Rotas</a>
                    </p>
                    <div className="flex space-x-1 text-sm text-gray-500">
                      <time dateTime={post.date}>{post.date}</time>
                      <span aria-hidden="true">&middot;</span>
                      <span>5 min leitura</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* SEO Strategy Content (Visible to user but mainly for crawling) */}
        <div className="mt-20 bg-gray-50 p-8 rounded-xl border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Perguntas Frequentes</h3>
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-gray-800">Como funciona o aluguer de viaturas TVDE sem fidelização?</h4>
              <p className="text-gray-600 text-sm mt-1">
                Na Rotas TVDE, oferecemos contratos semanais flexíveis. Pode devolver a viatura com um aviso prévio curto, ideal para quem quer experimentar a atividade de motorista Uber ou Bolt sem compromissos de longo prazo (leasing ou crédito).
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">Os carros incluem seguro para transporte de passageiros?</h4>
              <p className="text-gray-600 text-sm mt-1">
                Sim. Todas as nossas viaturas têm seguro específico para a atividade TVDE, cobertura de ocupantes e responsabilidade civil, cumprindo integralmente a Lei 45/2018.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">Têm carros para Uber Green ou Bolt Electric?</h4>
              <p className="text-gray-600 text-sm mt-1">
                Dispomos de uma frota elétrica moderna (ex: Peugeot e-2008, Nissan Leaf) que permite acesso às categorias mais rentáveis e poupança significativa em combustível.
              </p>
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-2">Pesquisas Relacionadas:</p>
            <div className="flex flex-wrap gap-2">
              {SEO_KEYWORDS.map((kw, idx) => (
                <span key={idx} className="bg-white border border-gray-200 px-2 py-1 rounded text-xs text-gray-500">
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;