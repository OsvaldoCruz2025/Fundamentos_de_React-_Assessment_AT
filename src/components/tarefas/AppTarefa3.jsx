// src/tarefas/AppTarefa3.jsx
import Header from "../Header";

function EnvironmentCardObjeto({ monitor }) {
  const { location, condition, isActive, lastUpdate, description } = monitor;

  return (
    <div style={styles.card}>
      <h2 style={styles.location}>{location}</h2>
      <p>
        <strong>Condição:</strong> {condition}
      </p>
      <p>
        <strong>Status:</strong>{" "}
        {isActive ? "Monitoramento Ativo" : "Monitoramento Inativo"}
      </p>
      <p>
        <strong>Descrição:</strong> {description}
      </p>
      <p>
        <small>Última atualização: {lastUpdate}</small>
      </p>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #d0d7de",
    borderRadius: "10px",
    padding: "16px",
    margin: "12px 0",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    backgroundColor: "#ffffff",
    maxWidth: "420px",
  },
  location: {
    margin: "0 0 8px 0",
    textAlign: "center",
  },
};

export default function AppTarefa3() {
  const monitor1 = {
    id: 1,
    location: "Floresta Amazônica",
    condition: "Umidade elevada e temperatura estável",
    isActive: true,
    lastUpdate: "05/12/2025 14:32",
    description:
      "Sensores indicam condições dentro dos níveis esperados para a estação atual.",
  };

  const monitor2 = {
    id: 2,
    location: "Pantanal",
    condition: "Risco de incêndio moderado",
    isActive: false,
    lastUpdate: "04/12/2025 18:10",
    description:
      "Monitoramento temporariamente suspenso para manutenção dos equipamentos.",
  };

  return (
    <div style={{ padding: "16px", fontFamily: "sans-serif" }}>
      <Header />
      <EnvironmentCardObjeto monitor={monitor1} />
      <EnvironmentCardObjeto monitor={monitor2} />
    </div>
  );
}
