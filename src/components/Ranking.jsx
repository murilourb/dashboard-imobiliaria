function Ranking() {
    const corretores = [
      { nome: "Ana", pontos: 78 },
      { nome: "Carlos", pontos: 64 },
      { nome: "João", pontos: 52 },
    ]
  
    return (
      <div style={{ marginTop: 40 }}>
        <h2>⭐ Estrela da Semana</h2>
  
        <ul>
          {corretores.map((corretor, index) => (
            <li key={index}>
              {corretor.nome} — {corretor.pontos} pts
            </li>
          ))}
        </ul>
      </div>
    )
  }
  
  export default Ranking
  