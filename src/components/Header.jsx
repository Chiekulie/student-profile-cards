const Header = ({ title, studentCount, averageScore }) => {
  return (
    <header className="app-header">
      <h1 className="app-title">{title}</h1>
      <p className="app-subtitle">{`${studentCount} Students Enrolled | Class Average: ${averageScore.toFixed(1)}%`}</p>
    </header>
  );
};

export default Header;
