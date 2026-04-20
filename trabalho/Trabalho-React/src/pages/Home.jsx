import './Home.css';

export default function Home() {
  return (
    <section className="home">
      <div className="home-container">
        <h2>Bem-vindo ao Game Central! 🎮</h2>
        <p className="welcome-message">
          Aqui você encontra informações sobre os jogos mais populares do momento.
          Explore nossa seleção de games, descubra novas aventuras e divirta-se!
        </p>
        <div className="home-features">
          <div className="feature">
            <h3>🎯 Seleção Curada</h3>
            <p>Os melhores jogos selecionados especialmente para você.</p>
          </div>
          <div className="feature">
            <h3>🌟 Recomendações</h3>
            <p>Descubra jogos baseados em seus interesses.</p>
          </div>
          <div className="feature">
            <h3>💬 Comunidade</h3>
            <p>Compartilhe suas experiências com outros jogadores.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
