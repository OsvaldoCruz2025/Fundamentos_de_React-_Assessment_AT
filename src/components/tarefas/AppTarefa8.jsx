// src/tarefas/AppTarefa8.jsx
import { useEffect, useState } from "react";
import Header from "../Header";
import EnvironmentList from "../EnvironmentList";

export default function AppTarefa8() {
  const [monitoringData, setMonitoringData] = useState([]);

  // Estados da Tarefa 8
  const [details, setDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState(null);

  // ---------- Tarefa 7: fetch básico ----------
  const fetchMonitoringData = () => {
    fetch("/monitoring.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Erro ao buscar os dados de monitoramento");
        }
        return response.json();
      })
      .then((data) => setMonitoringData(data))
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    fetchMonitoringData();
  }, []);

  // ---------- Tarefa 8: async/await ----------
  const fetchLocationDetails = async (id) => {
    setDetailsLoading(true);
    setDetailsError(null);
    setDetails(null);

    try {
      const response = await fetch(`/monitoringDetails${id}.json`);

      if (!response.ok) {
        throw new Error("Não foi possível carregar os detalhes desse local.");
      }

      const data = await response.json();
      setDetails(data);
    } catch (error) {
      setDetailsError(error.message);
    } finally {
      setDetailsLoading(false);
    }
  };

  return (
    <div style={{ padding: "16px", fontFamily: "sans-serif" }}>
      <Header />

      {/* Lista contendo o botão "Ver detalhes" */}
      <EnvironmentList
        monitoringData={monitoringData}
        onSelectLocation={fetchLocationDetails}
      />

      <div style={{ marginTop: "24px" }}>
        <h3>Detalhes do local selecionado</h3>

        {detailsLoading && <p>Carregando detalhes...</p>}

        {detailsError && <p style={{ color: "red" }}>{detailsError}</p>}

        {details && !detailsLoading && !detailsError && (
          <div style={{ marginTop: "8px" }}>
            <p>
              <strong>ID:</strong> {details.id}
            </p>
            <p>
              <strong>Responsável:</strong> {details.manager}
            </p>
            <p>
              <strong>Última inspeção:</strong> {details.lastInspection}
            </p>
            <p>
              <strong>Notas:</strong> {details.notes}
            </p>
          </div>
        )}

        {!details && !detailsLoading && !detailsError && (
          <p>Nenhum local selecionado.</p>
        )}
      </div>
    </div>
  );
}
