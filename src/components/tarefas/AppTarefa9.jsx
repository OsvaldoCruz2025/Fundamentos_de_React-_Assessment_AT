// src/tarefas/AppTarefa9.jsx
import { useEffect, useState } from "react";
import Header from "../Header";
import EnvironmentList from "../EnvironmentList";

export default function AppTarefa9() {
  const [monitoringData, setMonitoringData] = useState([]);

  // estados para detalhes do local (T8)
  const [details, setDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState(null);

  // estados para lista de sensores (T9)
  const [sensors, setSensors] = useState([]);
  const [sensorsError, setSensorsError] = useState(null);

  // ---------- T7: buscar lista principal ----------
  const fetchMonitoringData = () => {
    fetch("/monitoring.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Erro ao buscar os dados de monitoramento");
        }
        return response.json();
      })
      .then((data) => setMonitoringData(data))
      .catch((error) => console.error("Erro no fetch da lista:", error));
  };

  useEffect(() => {
    fetchMonitoringData();
  }, []);

  // ---------- T9: async/await + detalhes + sensores ----------
  const fetchLocationDetails = async (id) => {
    setDetailsLoading(true);
    setDetailsError(null);
    setSensorsError(null);
    setDetails(null);
    setSensors([]);

    try {
      // detalhes do local
      const detailsResponse = await fetch(`/monitoringDetails${id}.json`);

      if (!detailsResponse.ok) {
        throw new Error("Não foi possível carregar os detalhes desse local.");
      }

      const detailsData = await detailsResponse.json();
      setDetails(detailsData);

      // lista de sensores do local
      const sensorsResponse = await fetch(`/monitoringSensors${id}.json`);

      if (!sensorsResponse.ok) {
        throw new Error("Não foi possível carregar os sensores desse local.");
      }

      const sensorsData = await sensorsResponse.json();
      setSensors(sensorsData);
    } catch (error) {
      // se der erro em qualquer ponto, guardamos a mensagem
      setDetailsError(error.message);
    } finally {
      setDetailsLoading(false);
    }
  };

  return (
    <div style={{ padding: "16px", fontFamily: "sans-serif" }}>
      <Header />

      {/* Lista principal de locais */}
      <EnvironmentList
        monitoringData={monitoringData}
        onSelectLocation={fetchLocationDetails}
      />

      {/* Área de detalhes e sensores */}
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

            <h4 style={{ marginTop: "16px" }}>Sensores do local</h4>

            {sensorsError && <p style={{ color: "red" }}>{sensorsError}</p>}

            {sensors.length > 0 ? (
              <ul>
                {sensors.map((sensor) => (
                  <li key={sensor.id}>
                    <strong>{sensor.name}</strong> — {sensor.type} (
                    {sensor.status})
                  </li>
                ))}
              </ul>
            ) : (
              <p>Nenhum sensor encontrado para este local.</p>
            )}
          </div>
        )}

        {!details && !detailsLoading && !detailsError && (
          <p>Nenhum local selecionado.</p>
        )}
      </div>
    </div>
  );
}
