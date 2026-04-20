import './Games.css';

export default function Games() {
  const games = [
    {
      id: 1,
      title: 'Elden Ring',
      description: 'Uma épica experiência de RPG de ação em um mundo aberto misterioso.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=400&fit=crop',
      link: 'https://www.elden-ring.com/'
    },
    {
      id: 2,
      title: 'The Legend of Zelda: Breath of the Wild',
      description: 'Uma aventura épica em um mundo aberto repleto de mistérios.',
      image: 'https://images.unsplash.com/photo-1599744842e5-81ba62de2c12?w=300&h=400&fit=crop',
      link: 'https://www.zelda.com/'
    },
    {
      id: 3,
      title: 'Cyberpunk 2077',
      description: 'Um jogo de RPG futurista com uma história envolvente em Night City.',
      image: 'https://images.unsplash.com/photo-1579954614562-ec2e9ef744e4?w=300&h=400&fit=crop',
      link: 'https://www.cyberpunk.net/'
    },
    {
      id: 4,
      title: 'Hogwarts Legacy',
      description: 'Viva a história de um aluno de Hogwarts em um mundo cheio de magia.',
      image: 'https://images.unsplash.com/photo-1538481143235-86c98ac78b14?w=300&h=400&fit=crop',
      link: 'https://www.hogwartslegacy.com/'
    },
    {
      id: 5,
      title: 'Spider-Man: Miles Morales',
      description: 'Seja o novo Spider-Man em Nova York e proteja a cidade.',
      image: 'https://images.unsplash.com/photo-1599745014038-a72c7f408a0a?w=300&h=400&fit=crop',
      link: 'https://www.playstation.com/en-us/games/marvels-spider-man-miles-morales/'
    },
    {
      id: 6,
      title: 'Starfield',
      description: 'Explore o universo em uma aventura espacial sem limites.',
      image: 'https://images.unsplash.com/photo-1585299674426-d6c4ee0ed430?w=300&h=400&fit=crop',
      link: 'https://www.bethesda.net/en/game/starfield'
    }
  ];

  return (
    <section className="games">
      <div className="games-container">
        <h2>🎮 Catálogo de Jogos</h2>
        <p className="section-subtitle">Conheça alguns dos jogos mais incríveis do momento</p>
        
        <div className="games-grid">
          {games.map((game) => (
            <div key={game.id} className="game-card">
              <img 
                src={game.image} 
                alt={game.title}
                className="game-image"
              />
              <div className="game-info">
                <h3>{game.title}</h3>
                <p>{game.description}</p>
                <a 
                  href={game.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="game-link"
                >
                  Saiba Mais →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
