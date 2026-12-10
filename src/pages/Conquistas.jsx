import { Award, BookOpen, Moon, Zap, Search, Compass, MessageSquare, HelpCircle } from 'lucide-react';

const traducoesConquistas = {
  'Português': {
    titulo: 'Suas Medalhas de Leitura',
    itens: [
      { id: 1, titulo: 'Leitor Diário', desc: 'Leia todos os dias' },
      { id: 2, titulo: 'Devorador de Livros', desc: '14 livros lidos' },
      { id: 3, titulo: 'Coruja Noturna', desc: 'Leia de noite' },
      { id: 4, titulo: 'Maratonista', desc: 'Leia 100 páginas' },
      { id: 5, titulo: 'Detetive', desc: 'Leia 1 livro de suspense' },
      { id: 6, titulo: 'Eclético', desc: 'Leia dois livros opostos' },
      { id: 7, titulo: 'Crítico Literário', desc: 'Escreva sua primeira resenha' },
      { id: 8, titulo: 'A Ser Descoberto...', desc: '' }
    ]
  },
  'Inglês': {
    titulo: 'Your Reading Badges',
    itens: [
      { id: 1, titulo: 'Daily Reader', desc: 'Read every day' },
      { id: 2, titulo: 'Bookworm', desc: '14 books read' },
      { id: 3, titulo: 'Night Owl', desc: 'Read at night' },
      { id: 4, titulo: 'Marathoner', desc: 'Read 100 pages' },
      { id: 5, titulo: 'Detective', desc: 'Read 1 thriller book' },
      { id: 6, titulo: 'Eclectic', desc: 'Read two opposite books' },
      { id: 7, titulo: 'Literary Critic', desc: 'Write your first review' },
      { id: 8, titulo: 'To Be Discovered...', desc: '' }
    ]
  },
  'Espanhol': {
    titulo: 'Tus Medallas de Lectura',
    itens: [
      { id: 1, titulo: 'Lector Diario', desc: 'Lee todos los días' },
      { id: 2, titulo: 'Devorador de Libros', desc: '14 libros leídos' },
      { id: 3, titulo: 'Búho Nocturno', desc: 'Lee de noche' },
      { id: 4, titulo: 'Maratonista', desc: 'Lee 100 páginas' },
      { id: 5, titulo: 'Detective', desc: 'Lee 1 libro de suspenso' },
      { id: 6, titulo: 'Ecléctico', desc: 'Lee dos libros opuestos' },
      { id: 7, titulo: 'Crítico Literario', desc: 'Escribe tu primera reseña' },
      { id: 8, titulo: 'Por Descubrir...', desc: '' }
    ]
  }
};

export default function Conquistas({ idioma }) {
  const t = traducoesConquistas[idioma || 'Português'];

  const configMedalhas = [
    { id: 1, icone: <Award className="text-yellow-500" size={28} />, ativa: true },
    { id: 2, icone: <BookOpen className="text-green-600" size={28} />, ativa: true },
    { id: 3, icone: <Moon className="text-purple-600" size={28} />, ativa: true },
    { id: 4, icone: <Zap className="text-orange-500" size={28} />, ativa: true },
    { id: 5, icone: <Search className="text-blue-500" size={28} />, ativa: true },
    { id: 6, icone: <Compass className="text-indigo-500" size={28} />, ativa: true },
    { id: 7, icone: <MessageSquare className="text-cyan-600" size={28} />, ativa: true },
    { id: 8, icone: <HelpCircle className="text-gray-300" size={28} />, ativa: false },
  ];

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8">
      <h1 className="font-iosevka text-3xl font-bold text-[#1A2E5A] mb-8 text-left">
        {t.titulo}
      </h1>

      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 list-none p-0">
        {configMedalhas.map((config, index) => {
          const textoItem = t.itens[index];
          return (
            <li 
              key={config.id}
              className={`border-2 rounded-3xl p-6 flex flex-col items-center justify-center text-center shadow-sm min-h-[140px] transition-all ${
                config.ativa 
                  ? 'bg-white border-gray-100 hover:shadow-md' 
                  : 'bg-gray-50 border-gray-200 border-dashed opacity-60'
              }`}
            >
              <div className="mb-3">{config.icone}</div>
              <strong className="font-iosevka text-xl font-bold text-[#1A2E5A]">
                {textoItem.titulo}
              </strong>
              {textoItem.desc && (
                <p className="text-sm font-medium text-gray-400 mt-1">
                  {textoItem.desc}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </main>
  );
}
