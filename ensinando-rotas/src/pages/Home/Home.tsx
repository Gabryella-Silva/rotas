import './Home.css'

export default function  Home() {
  return (
    <div className='container'>
      {/* Título principal da página inicial */}
      <h1>Página Inicial</h1>

      {/* Texto introdutório da aplicação */}
      <p>
         Lorem, ipsum dolor sit amet consectetur adipisicing elit. Doloribus eligendi quisquam autem et laboriosam? Minus tempora sed, id iusto aspernatur dolor ipsum rerum veniam aperiam incidunt obcaecati earum atque adipisci beatae nostrum asperiores sit facere. Maxime consectetur enim est, ipsum ipsam cupiditate vitae. Dolor magni veniam reiciendis, dignissimos perspiciatis odit.
      </p>

      {/* Seção explicativa */}
      <section>
        <h2>O que você vai aprender</h2>

        <ul>
          <li>Como funciona a navegação entre páginas</li>
          <li>O uso do React Router DOM</li>
          <li>A separação de páginas e componentes</li>
        </ul>
      </section>
    </div>
  );
}

