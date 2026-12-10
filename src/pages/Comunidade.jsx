import { useState } from 'react';
import { Heart, FileText } from 'lucide-react';

const imagensAssets = import.meta.glob('../assets/*', { eager: true, import: 'default' });

function pegarImagem(prefixo) {
  const chave = Object.keys(imagensAssets).find((caminho) => caminho.includes(prefixo));
  return chave ? imagensAssets[chave] : '';
}

const traducoesComunidade = {
  'Português': {
    titulo: 'Feed de Leitura',
    sub: 'descubra o que sua comunidade está lendo agora - 2 novas resenhas',
    curtidas: 'Curtidas',
    novaResenha: 'Escrever nova resenha'
  },
  'Inglês': {
    titulo: 'Reading Feed',
    sub: 'discover what your community is reading right now - 2 new reviews',
    curtidas: 'Likes',
    novaResenha: 'Write new review'
  },
  'Espanhol': {
    titulo: 'Feed de Lectura',
    sub: 'descubre lo que tu comunidad está leyendo ahora - 2 nuevas reseñas',
    curtidas: 'Me gusta',
    novaResenha: 'Escribir nueva reseña'
  }
};

export default function Comunidade({ idioma }) {
  const t = traducoesComunidade[idioma || 'Português'];

  const [posts, setPosts] = useState([
    {
      id: 1,
      autor: 'Francisco Júnior',
      foto: pegarImagem('image_2OpTn6'),
      acao: 'concluiu a leitura de "O Crime do Padre Amaro"',
      capa: pegarImagem('image_HAwQ0c'),
      resenha: 'O Crime do Padre Amaro é um clássico do Realismo que não envelhece. Eça de Queirós entrega uma crítica feroz e cirúrgica à sociedade e à Igreja do século XIX. Através da história do Padre Amaro e de Amélia, o livro escancara a falsa moralidade, a covardia e o peso das aparências em uma cidade pequena. Narrativa envolvente, personagens falhos e uma leitura que provoca indignação do início ao fim. Indispensável!',
      curtidas: 23,
      curtido: false
    },
    {
      id: 2,
      autor: 'Lianna Rodrigues',
      foto: pegarImagem('image_n78bX4'),
      acao: 'concluiu a leitura de "Call Me by Your Name"',
      capa: pegarImagem('image_X_b2do'),
      resenha: 'Call Me by Your Name é puro sentimento. André Aciman traduz com perfeição aquele caos de ter 17 anos: o desejo sufocante, a obsessão, o medo da rejeição e a confusão de se apaixonar por alguém que parece inalcançável. Tudo isso com o cenário impecável do verão italiano nos anos 80 - sol, piano, livros e uma tensão absurda. O monólogo do pai no final te destrói por completo. Uma obra-prima melancólica que dói de tão linda. Li de uma vez e chorei horrores.',
      curtidas: 62,
      curtido: false
    }
  ]);

  const toggleCurtida = (id) => {
    setPosts(posts.map((post) => {
      if (post.id === id) {
        return {
          ...post,
          curtidas: post.curtido ? post.curtidas - 1 : post.curtidas + 1,
          curtido: !post.curtido
        };
      }
      return post;
    }));
  };

  return (
    <main className="flex-1 w-full max-w-4xl mx-auto px-6 py-8 relative">
      <header className="mb-8 text-left">
        <h1 className="font-iosevka text-3xl font-bold text-[#1A2E5A]">{t.titulo}</h1>
        <p className="text-gray-400 font-medium text-sm md:text-base mt-1">
          {t.sub}
        </p>
      </header>

      <section className="space-y-6" aria-label="Feed de publicações">
        {posts.map((post) => (
          <article key={post.id} className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row gap-6 relative items-start">
            <div className="flex items-center md:items-start gap-4 min-w-[200px]">
              <img src={post.foto} alt={`Foto de perfil de ${post.autor}`} className="w-14 h-14 rounded-full object-cover border border-gray-200" />
              <div className="text-left">
                <h2 className="font-iosevka text-xl font-bold text-black leading-tight">{post.autor}</h2>
                <p className="text-xs font-medium text-gray-400 mt-1">{post.acao}</p>
              </div>
            </div>

            <div className="flex-1 flex flex-col sm:flex-row gap-4 items-start w-full">
              <img src={post.capa} alt={`Capa do livro associada à resenha de ${post.autor}`} className="w-28 h-40 object-cover rounded-xl shadow-sm border border-gray-100 flex-shrink-0" />
              <div className="text-left flex-1">
                <p className="text-sm md:text-base text-gray-500 font-medium leading-relaxed">
                  {post.resenha}
                </p>
                
                <footer className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-xs md:text-sm text-gray-400 font-medium w-full">
                  <span>( ★ ★ ★ ★ ★ )</span>
                  <button 
                    type="button"
                    onClick={() => toggleCurtida(post.id)}
                    className={`flex items-center gap-1.5 transition-colors font-semibold cursor-pointer ${post.curtido ? 'text-red-500' : 'text-black hover:text-red-500'}`}
                  >
                    <Heart size={16} fill={post.curtido ? 'currentColor' : 'none'} />
                    <span>{post.curtidas} {t.curtidas}</span>
                  </button>
                </footer>
              </div>
            </div>
          </article>
        ))}
      </section>

      <button 
        type="button"
        aria-label={t.novaResenha} 
        className="fixed bottom-8 right-8 md:right-12 bg-[#2D7CF6] hover:bg-[#1A62D6] text-white p-4 rounded-full shadow-lg transition-transform hover:scale-105 flex items-center justify-center cursor-pointer"
      >
        <FileText size={24} />
      </button>
    </main>
  );
}
