function MetricCard({ title, value, subtitle }) {
    return (
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: 12,
          padding: 20,
          minWidth: 200,
        }}
      >
        <h3>{title}</h3>
        <h2>{value}</h2>
        <p>{subtitle}</p>
      </div>
    )
  }
  
  export default MetricCard
  