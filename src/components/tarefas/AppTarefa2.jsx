// src/tarefas/AppTarefa2.jsx
import Header from "../Header";

function EnvironmentCardPrimitivo({ location, condition, isActive }) {
  return (
    <div style={styles.card}>
      <h2>{location}</h2>
      <p>Condição: {condition}</p>
      <p>
        Status: {isActive ? "Monitoramento Ativo" : "Monitoramento Inativo"}
      </p>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    padding: "12px",
    borderRadius: "8px",
    marginBottom: "10px",
  },
};

export default function AppTarefa2() {
  return (
    <div style={{ padding: "16px", fontFamily: "sans-serif" }}>
      <Header />
      <EnvironmentCardPrimitivo
        location="Floresta Amazônica"
        condition="Umidade elevada e temperatura estável"
        isActive={true}
      />
      <EnvironmentCardPrimitivo
        location="Pantanal"
        condition="Risco de incêndio moderado"
        isActive={false}
      />
    </div>
  );
}
