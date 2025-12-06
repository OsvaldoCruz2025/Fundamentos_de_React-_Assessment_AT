// src/tarefas/AppTarefa6.jsx
import { useState } from "react";
import Header from "../Header";
import EnvironmentList from "../EnvironmentList";

export default function AppTarefa6() {
  const [isFormVisible, setIsFormVisible] = useState(false);

  function toggleForm() {
    setIsFormVisible(!isFormVisible);
  }

  const monitoringData = [
    {
      id: 1,
      location: "Floresta Amazônica",
      condition: "Umidade elevada e temperatura estável",
      isActive: true,
      lastUpdate: "05/12/2025 14:32",
      description:
        "Sensores indicam condições dentro dos níveis esperados para a estação atual.",
    },
    {
      id: 2,
      location: "Pantanal",
      condition: "Risco de incêndio moderado",
      isActive: false,
      lastUpdate: "04/12/2025 18:10",
      description:
        "Monitoramento temporariamente suspenso para manutenção dos equipamentos.",
    },
  ];

  return (
    <div style={{ padding: "16px", fontFamily: "sans-serif" }}>
      <Header />

      <button onClick={toggleForm} style={{ margin: "12px 0" }}>
        {isFormVisible ? "Esconder formulário" : "Adicionar novo local"}
      </button>

      {isFormVisible && (
        <form
          style={{
            marginBottom: "20px",
            padding: "10px",
            border: "1px solid #ccc",
          }}
        >
          <h3>Cadastro de Novo Local</h3>

          <label>Nome do Local:</label>
          <input type="text" placeholder="Digite o local" />

          <br />
          <br />

          <label>Condição:</label>
          <input type="text" placeholder="Digite a condição" />

          <br />
          <br />

          <button type="submit">Salvar</button>
        </form>
      )}

      <EnvironmentList monitoringData={monitoringData} />
    </div>
  );
}
