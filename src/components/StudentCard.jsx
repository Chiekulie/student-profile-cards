import Badge from "./Badge";
import StatBar from "./StatBar";

const StudentCard = ({ firstName, lastName, track, score, isActive, skills, avatar, getGrade }) => {
  return (
    <div className={`student-card ${isActive ? "" : "student-card--inactive"}`}>
      <div className="card-header">
        <img src={avatar} alt={`${firstName} ${lastName}`} className="avatar" />
      </div>
      <div className="card-body">
        <h2 className="student-name">{`${firstName} ${lastName}`}</h2>
        <div className="badges">
          <Badge label={track} type="track" />
          <Badge label={isActive ? "Active" : "Inactive"} type="status" />
          <Badge label={`Grade: ${getGrade(score)}`} type="grade" />
        </div>
        <StatBar score={score} label="Score" />
        <div className="skills-section">
          <span className="skills-label">Skills: </span>
          {skills.length > 0
            ? skills.map((skill) => <span key={skill} className="skill-item">{skill}</span>)
            : <span className="no-skills">No skills listed yet</span>
          }
        </div>
      </div>
    </div>
  );
};

export default StudentCard;
