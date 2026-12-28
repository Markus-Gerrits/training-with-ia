import './home.css'

export default function Home() {
  return (
    <main>
      <picture className="forge">
        <source media="(max-aspect-ratio: 3/5)" type="image/avif" srcSet="/forja-mobile.avif" />
        <source type="image/avif" srcSet="/forja.avif" />
        <img src="/forja.webp" alt="" fetchPriority="high" />
      </picture>
      <section>
        <div className="ornament" aria-hidden="true">
          <svg viewBox="0 0 80 64" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="10" y="14" width="32" height="44" rx="3" transform="rotate(-18 26 36)" />
            <rect x="38" y="14" width="32" height="44" rx="3" transform="rotate(18 54 36)" />
            <rect x="22" y="4" width="36" height="50" rx="3" fill="#17110e" />
            <path d="M26 8h28v42H26z" strokeWidth=".7" />
            <path d="M40 15Q42 27 50 29Q42 31 40 43Q38 31 30 29Q38 27 40 15" fill="currentColor" />
          </svg>
        </div>
        <h1>Em construção</h1>
        <p>
          Entre as ruínas de um reino medieval, estamos forjando um novo jogo de cartas para o
          navegador.
        </p>
        <div className="diamonds" aria-hidden="true" />
      </section>
    </main>
  )
}
