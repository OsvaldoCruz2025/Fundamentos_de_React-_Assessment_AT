// src/tarefas/AppTarefa5.jsx
import Header from "../Header";
import EnvironmentList from "../EnvironmentList";

export default function AppTarefa5() {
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
      <EnvironmentList monitoringData={monitoringData} />
    </div>
  );
}
