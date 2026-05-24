const StatBar = ({ score, label = "Score" }) => {
  const color = score >= 80 ? "#4caf50" : score >= 60 ? "#ff9800" : "#f44336";

  return (
    <div className="stat-bar-wrapper">
      <span className="stat-bar-label">{label}:</span>
      <div className="stat-bar-track">
        <div
          className="stat-bar-fill"
          style={{ width: `${score}%`, backgroundColor: color }}
        />
      </div>
      <span className="stat-bar-score">{score}%</span>
    </div>
  );
};

export default StatBar;
