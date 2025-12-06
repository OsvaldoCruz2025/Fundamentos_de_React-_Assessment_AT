// src/tarefas/AppTarefa7.jsx
import { useEffect, useState } from "react";
import Header from "../Header";
import EnvironmentList from "../EnvironmentList";

export default function AppTarefa7() {
  const [monitoringData, setMonitoringData] = useState([]);

  const fetchMonitoringData = () => {
    fetch("/monitoring.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Erro ao buscar os dados de monitoramento");
        }
        return response.json();
      })
      .then((data) => {
        setMonitoringData(data);
      })
      .catch((error) => {
        console.error("Erro no fetch:", error);
      });
  };

  useEffect(() => {
    fetchMonitoringData();
  }, []);

  return (
    <div style={{ padding: "16px", fontFamily: "sans-serif" }}>
      <Header />
      <EnvironmentList monitoringData={monitoringData} />
    </div>
  );
}
