import StudentCard from "./StudentCard";

const StudentList = ({ students, title = "All Students", getGrade, children }) => {
  return (
    <section className="student-list-section">
      <h2 className="section-title">{title}</h2>
      {students.length === 0 ? (
        <p>No students to display</p>
      ) : (
        <div className="student-list">
          {students.map((student) => (
            <StudentCard key={student.id} {...student} getGrade={getGrade} />
          ))}
        </div>
      )}
      {children}
    </section>
  );
};

export default StudentList;
