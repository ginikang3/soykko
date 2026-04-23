import Link from 'next/link';

// 데이터: 스페인어 현지화 적용
const projects = [
  {
    title: "Nombre Coreano",
    description: "¿Cuál sería mi nombre coreano? Generador de nombres",
    url: "https://nombre-coreano.vercel.app",
    emoji: "🇰🇷"
  },
  {
    title: "Cosmetic Portal",
    description: "Cosméticos recomendados por Soykko ¡Cupón 5% desc!",
    url: "https://cosmetic-portal.vercel.app",
    emoji: "💄"
  },
  {
    title: "Seoul Travel Calc",
    description: "Calcula el presupuesto de tu viaje a Seúl",
    url: "https://seoul-travel-calc.vercel.app",
    emoji: "💰"
  },
  {
    title: "Mundial Latino",
    description: "¿Cuál es el favorito de los latinos? ¡Vota ya!",
    url: "https://latin-worldcup.vercel.app",
    emoji: "🏆"
  },
  {
    title: "Simri (Test psicológico)",
    description: "Descubre tu personalidad con este test",
    url: "https://simri.lat",
    emoji: "🧠"
  },
  {
    title: "Soykko Booth",
    description: "Un espacio especial para guardar tus recuerdos",
    url: "https://snapi.lat",
    emoji: "📸"
  },
  {
    title: "Noticias Falsas",
    description: "Crea noticias falsas para bromear con tus amigos",
    url: "https://latam-en-vivo.online",
    emoji: "📰"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-black px-6 py-12 flex flex-col items-center font-sans">
      {/* Sección de perfil */}
      <header className="text-center mb-10">
        <div className="w-24 h-24 bg-zinc-900 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
          S
        </div>
        <h1 className="text-3xl font-black tracking-tighter uppercase">soykko</h1>
        <p className="text-gray-500 text-sm mt-2 font-medium">Mis proyectos y servicios</p>
      </header>

      {/* Lista de enlaces */}
      <main className="w-full max-w-md flex flex-col gap-4">
        {projects.map((project, idx) => (
          <Link
            key={idx}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center p-5 bg-white border border-gray-200 rounded-2xl shadow-sm hover:border-zinc-800 hover:shadow-md transition-all active:scale-[0.97]"
          >
            <div className="text-3xl mr-5 group-hover:scale-110 transition-transform">
              {project.emoji}
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-tight group-hover:text-zinc-800">
                {project.title}
              </span>
              <span className="text-xs text-gray-500 mt-1 leading-snug">
                {project.description}
              </span>
            </div>
          </Link>
        ))}

        {/* 웹사이트 제작 문의 섹션 */}
        <div className="mt-4 p-5 bg-zinc-100 border border-zinc-200 rounded-2xl text-center">
          <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider mb-1">
            Contacto para creación de sitios web
          </p>
          <a 
            href="mailto:kangsyoutube@naver.com" 
            className="text-sm font-bold text-zinc-900 hover:underline"
          >
            kangsyoutube@naver.com
          </a>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto pt-16 text-[10px] text-gray-400 tracking-[0.2em] font-bold uppercase">
        © 2026 SOYKKO
      </footer>
    </div>
  );
}