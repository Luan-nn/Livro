import { useState, useRef } from 'react';
import { Camera } from 'lucide-react';
import avatarAnna from '../assets/image_qoeXW6.png';
import avatarCachorro from '../assets/image_Poh5_v.png';
import capaRazaoDoAmor from '../assets/image_Lj667e.png';
import capaPrincipeCruel from '../assets/image_HmQzbZ.png';

const traducoesConfig = {
  'Português': {
    titulo: 'Configurações de Perfil',
    alterarFoto: 'Alterar foto de perfil',
    campo1: 'Nome de exibição',
    p1: 'Digite seu nome de exibição',
    campo2: 'E-mail',
    p2: 'seu@email.com',
    campo3: 'Meta atual de livros',
    p3: 'Ex: 12 livros por ano',
    btnSalvar: 'Salvar alterações',
    salvoMsg: 'Configurações salvas com sucesso!',
    seguindo: 'Seguindo',
    lendoAgora: 'Anna e +1 estão lendo “1984”',
    topsSemana: 'Tops da Semana'
  },
  'Inglês': {
    titulo: 'Profile Settings',
    alterarFoto: 'Change profile picture',
    campo1: 'Display name',
    p1: 'Enter your display name',
    campo2: 'Email',
    p2: 'your@email.com',
    campo3: 'Current book goal',
    p3: 'Ex: 12 books per year',
    btnSalvar: 'Save changes',
    salvoMsg: 'Settings saved successfully!',
    seguindo: 'Following',
    lendoAgora: 'Anna and +1 are reading “1984”',
    topsSemana: 'Tops of the Week'
  },
  'Espanhol': {
    titulo: 'Configuración de Perfil',
    alterarFoto: 'Cambiar foto de perfil',
    campo1: 'Nombre para mostrar',
    p1: 'Escribe tu nombre para mostrar',
    campo2: 'Correo electrónico',
    p2: 'tu@email.com',
    campo3: 'Meta actual de libros',
    p3: 'Ej: 12 libros al año',
    btnSalvar: 'Guardar cambios',
    salvoMsg: '¡Configuración guardada con éxito!',
    seguindo: 'Siguiendo',
    lendoAgora: 'Anna y +1 están leyendo “1984”',
    topsSemana: 'Tops de la Semana'
  }
};

export default function Configuracoes({ idioma }) {
  const t = traducoesConfig[idioma || 'Português'];
  const fileInputRef = useRef(null);

  const [fotoPreview, setFotoPreview] = useState(null);
  const [nomeExibicao, setNomeExibicao] = useState('');
  const [email, setEmail] = useState('');
  const [metaLivros, setMetaLivros] = useState('');

  const avataresSeguindo = [
    { id: 1, nome: 'Anna', foto: avatarAnna },
    { id: 2, nome: 'Amigo', foto: avatarCachorro }
  ];

  const livrosTop = [
    {
      id: 1,
      titulo: 'A Razão do Amor - Ali Hazelwood',
      capa: capaRazaoDoAmor
    },
    {
      id: 2,
      titulo: 'O Príncipe Cruel - Holly Black',
      capa: capaPrincipeCruel
    }
  ];

  const handleTrocarFoto = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFotoPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(t.salvoMsg);
  };

  return (
    <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-8">
      <h1 className="font-iosevka text-3xl font-bold text-[#1A2E5A] mb-8 text-left">
        {t.titulo}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Coluna Esquerda: Card Principal de Formulário */}
        <section 
          aria-label={t.titulo}
          className="lg:col-span-7 bg-white border border-gray-200 rounded-3xl p-6 md:p-10 shadow-sm"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Área da Foto de Perfil */}
            <div className="flex flex-col sm:flex-row items-center gap-6 mb-4">
              <div className="w-36 h-36 rounded-full bg-gray-200 border border-gray-300 flex items-center justify-center overflow-hidden flex-shrink-0">
                {fotoPreview ? (
                  <img 
                    src={fotoPreview} 
                    alt="Pré-visualização do perfil" 
                    className="w-full h-full object-cover" 
                  />
                ) : (
                  <Camera size={44} className="text-gray-400" strokeWidth={1.5} />
                )}
              </div>

              <div>
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleTrocarFoto}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="font-iosevka bg-gray-100 hover:bg-gray-200 text-gray-500 font-semibold px-5 py-2.5 rounded-lg border border-gray-200 transition-colors cursor-pointer text-sm md:text-base"
                >
                  {t.alterarFoto}
                </button>
              </div>
            </div>

            {/* Campo 1: Nome de exibição */}
            <div className="flex flex-col gap-2 text-left">
              <label htmlFor="nome-exibicao" className="font-iosevka text-lg font-bold text-black">
                {t.campo1}
              </label>
              <input
                type="text"
                id="nome-exibicao"
                value={nomeExibicao}
                onChange={(e) => setNomeExibicao(e.target.value)}
                placeholder={t.p1}
                className="w-full bg-white text-black px-4 py-3 rounded-xl border border-gray-300 focus:border-[#00B869] outline-none transition-colors font-medium"
              />
            </div>

            {/* Campo 2: E-mail */}
            <div className="flex flex-col gap-2 text-left">
              <label htmlFor="email-perfil" className="font-iosevka text-lg font-bold text-black">
                {t.campo2}
              </label>
              <input
                type="email"
                id="email-perfil"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.p2}
                className="w-full bg-white text-black px-4 py-3 rounded-xl border border-gray-300 focus:border-[#00B869] outline-none transition-colors font-medium"
              />
            </div>

            {/* Campo 3: Meta atual de livros */}
            <div className="flex flex-col gap-2 text-left">
              <label htmlFor="meta-livros" className="font-iosevka text-lg font-bold text-black">
                {t.campo3}
              </label>
              <input
                type="text"
                id="meta-livros"
                value={metaLivros}
                onChange={(e) => setMetaLivros(e.target.value)}
                placeholder={t.p3}
                className="w-full bg-white text-black px-4 py-3 rounded-xl border border-gray-300 focus:border-[#00B869] outline-none transition-colors font-medium"
              />
            </div>

            {/* Botão Salvar */}
            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="w-full sm:w-auto bg-[#00B869] hover:bg-[#00A05B] text-white font-bold px-8 py-3 rounded-xl shadow-sm transition-colors cursor-pointer"
              >
                {t.btnSalvar}
              </button>
            </div>
          </form>
        </section>

        {/* Coluna Direita: Cards de Seguindo e Tops da Semana */}
        <aside className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Card 1: Seguindo */}
          <article className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm relative text-center">
            <span className="absolute top-4 right-6 text-gray-300 font-bold tracking-widest select-none">
              •••
            </span>
            
            <h2 className="font-iosevka text-2xl font-bold text-[#1A2E5A] mb-5">
              {t.seguindo}
            </h2>

            <div className="flex items-center justify-center gap-4 mb-5">
              {avataresSeguindo.map((pessoa) => (
                <img
                  key={pessoa.id}
                  src={pessoa.foto}
                  alt={pessoa.nome}
                  className="w-20 h-20 rounded-full object-cover border border-gray-200 shadow-sm"
                />
              ))}
            </div>

            <p className="font-iosevka text-base md:text-lg font-bold text-black">
              {t.lendoAgora}
            </p>
          </article>

          {/* Card 2: Tops da Semana */}
          <article className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm relative text-center">
            <span className="absolute top-4 right-6 text-gray-300 font-bold tracking-widest select-none">
              •••
            </span>

            <h2 className="font-iosevka text-2xl font-bold text-[#1A2E5A] mb-5">
              {t.topsSemana}
            </h2>

            <div className="flex items-center justify-center gap-4">
              {livrosTop.map((livro) => (
                <img
                  key={livro.id}
                  src={livro.capa}
                  alt={livro.titulo}
                  className="w-32 h-48 object-cover rounded-xl shadow-sm border border-gray-100 hover:scale-105 transition-transform"
                />
              ))}
            </div>
          </article>

        </aside>
      </div>
    </main>
  );
}
