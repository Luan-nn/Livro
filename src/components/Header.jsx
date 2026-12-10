import { Link, useLocation } from 'react-router-dom';
import { User } from 'lucide-react';

const textosLogado = {
  'Português': {
    estante: 'Minha Estante',
    conquistas: 'Conquistas',
    comunidade: 'Comunidade',
    configuracoes: 'Configurações',
    editar: 'Editar perfil',
    saudacao: 'Olá, Leitor!'
  },
  'Inglês': {
    estante: 'My Bookshelf',
    conquistas: 'Achievements',
    comunidade: 'Community',
    configuracoes: 'Settings',
    editar: 'Edit profile',
    saudacao: 'Hello, Reader!'
  },
  'Espanhol': {
    estante: 'Mi Estante',
    conquistas: 'Logros',
    comunidade: 'Comunidad',
    configuracoes: 'Configuración',
    editar: 'Editar perfil',
    saudacao: '¡Hola, Lector!'
  }
};

export default function Header({ t, idioma }) {
  const location = useLocation();
  const rotasLogadas = ['/progresso', '/conquistas', '/comunidade', '/configuracoes'];
  const estaLogado = rotasLogadas.includes(location.pathname);

  if (estaLogado) {
    const nav = textosLogado[idioma || 'Português'];
    const isActive = (path) => location.pathname === path;

    return (
      <header className="w-full bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6 md:gap-8">
            <Link to="/" className="font-iosevka text-2xl md:text-3xl font-extrabold tracking-tight flex items-center">
              <span className="text-[#1A2E5A]">Ler</span>
              <span className="text-[#00C853]">Mais</span>
            </Link>

            <nav aria-label="Navegação do leitor" className="flex flex-wrap items-center gap-4 md:gap-6 text-sm md:text-base font-iosevka font-semibold">
              <Link
                to="/progresso"
                className={`transition-colors ${isActive('/progresso') ? 'text-black font-bold' : 'text-gray-400 hover:text-black'}`}
              >
                {nav.estante}
              </Link>
              <Link
                to="/conquistas"
                className={`transition-colors ${isActive('/conquistas') ? 'text-black font-bold' : 'text-gray-400 hover:text-black'}`}
              >
                {nav.conquistas}
              </Link>
              <Link
                to="/comunidade"
                className={`transition-colors ${isActive('/comunidade') ? 'text-black font-bold' : 'text-gray-400 hover:text-black'}`}
              >
                {nav.comunidade}
              </Link>
              <Link
                to="/configuracoes"
                className={`transition-colors ${isActive('/configuracoes') ? 'text-black font-bold' : 'text-gray-400 hover:text-black'}`}
              >
                {nav.configuracoes}
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4 font-iosevka text-sm md:text-base">
            <Link
              to="/configuracoes"
              className="text-gray-400 hover:text-[#0275D8] border-b border-[#0275D8] pb-0.5 font-medium transition-colors"
            >
              {nav.editar}
            </Link>

            <Link to="/configuracoes" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-full border border-gray-400 flex items-center justify-center text-gray-600 group-hover:border-black transition-colors">
                <User size={20} strokeWidth={1.75} />
              </div>
              <span className="font-bold text-black hidden sm:inline">
                {nav.saudacao}
              </span>
            </Link>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold tracking-tight text-black">
        Ler<span className="text-[#00D37F]">Mais</span>
      </Link>

      <nav className="hidden sm:flex gap-8 text-sm font-medium text-gray-400" aria-label="Navegação principal">
        <Link to="/" className="hover:text-black transition-colors">{t.inicio}</Link>
        <Link to="/sobre" className="hover:text-black transition-colors">{t.sobre}</Link>
        <Link to="/como-funciona" className="hover:text-black transition-colors">{t.funcionamento}</Link>
      </nav>
    </header>
  );
}
