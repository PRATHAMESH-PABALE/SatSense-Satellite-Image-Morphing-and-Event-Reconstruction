export default function MapStatistics({ events }) {

  const totalEvents = events.length;

  let maxMagnitude = 0;

  events.forEach(e => {
    if (e.magnitude && e.magnitude > maxMagnitude) {
      maxMagnitude = e.magnitude;
    }
  });

  return (

    <div
      style={{
        display: "flex",
        gap: "20px",
        marginBottom: "20px"
      }}
    >

      <div className="stat-box">
        <h3>{totalEvents}</h3>
        <p>Total Events</p>
      </div>

      <div className="stat-box">
        <h3>{maxMagnitude}</h3>
        <p>Highest Magnitude</p>
      </div>

      <div className="stat-box">
        <h3>{events.length > 0 ? "Active" : "None"}</h3>
        <p>Status</p>
      </div>

    </div>

  );
}