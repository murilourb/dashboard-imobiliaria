import MetricCard from "../components/MetricCard"
import Ranking from "../components/Ranking"

function Dashboard() {
  return (
    <div style={{ padding: 40 }}>
      <h1>Painel de Performance</h1>

      <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
        <MetricCard title="Ligações" value={42} subtitle="Realizadas na semana" />
        <MetricCard title="Visitas" value={8} subtitle="Agendadas" />
        <MetricCard title="Conteúdos" value={5} subtitle="Publicações" />
      </div>

      <Ranking />
    </div>
  )
}

export default Dashboard
