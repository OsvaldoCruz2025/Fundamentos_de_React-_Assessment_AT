import EnvironmentCard from "./EnvironmentCard";

export default function EnvironmentList({ monitoringData, onSelectLocation }) {
  return (
    <div style={styles.container}>
      {monitoringData.map((monitor) => (
        <EnvironmentCard
          key={monitor.id}
          monitor={monitor}
          onSelectLocation={onSelectLocation}
        />
      ))}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    alignItems: "flex-start",
    // flexWrap: "wrap", // permite quebrar linha quando a tela for pequena
    marginTop: "20px",
  },
};
