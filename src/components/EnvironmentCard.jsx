export default function EnvironmentCard({ monitor, onSelectLocation }) {
  const { location, condition, isActive, lastUpdate, description } = monitor;

  // Template Strings
  const resumoLocal = ` ${location}`;
  const resumoCondicao = ` ${condition}`;

  return (
    <div style={styles.card}>
      <h2 style={styles.location}>{location}</h2>

      {/* Mensagem dinâmica com Template String */}
      <p style={styles.summary}>
        <strong>Local:</strong>
        {resumoLocal}
      </p>
      <p style={styles.summary}>
        <strong>Condição:</strong>
        {resumoCondicao}
      </p>

      <p style={styles.description}>
        <strong>Descrição:</strong> {description}
      </p>

      <p style={styles.status}>
        <strong>Status:</strong>{" "}
        {isActive ? (
          <span style={{ color: "green" }}>Monitoramento Ativo</span>
        ) : (
          <span style={{ color: "red" }}>Monitoramento Inativo</span>
        )}
      </p>

      <p style={styles.lastUpdate}>
        <small>Última atualização: {lastUpdate}</small>
      </p>

      {/* Só aparece se a tarefa permitir ver detalhes */}
      {onSelectLocation && (
        <button
          style={styles.button}
          onClick={() => onSelectLocation(monitor.id)}
        >
          Ver detalhes
        </button>
      )}
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #d0d7de",
    borderRadius: "10px",
    padding: "14px",
    margin: "12px 0",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    backgroundColor: "#ffffff",
    width: "420px",
    minHeight: "280px", // 🔥 garante altura igual entre os cards
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between", // opcional, mantém botão alinhado ao final
  },
  location: {
    margin: "0 0 8px 0",
    textAlign: "center",
  },
  summary: {
    margin: "4px 0",
  },
  description: {
    margin: "8px 0",
  },
  status: {
    margin: "4px 0",
  },
  lastUpdate: {
    marginTop: "10px",
    color: "#555",
  },
  button: {
    marginTop: "10px",
    padding: "6px 12px",
    borderRadius: "6px",
    border: "1px solid #333",
    cursor: "pointer",
  },
};
