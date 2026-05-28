function StudentCard({ name, course, year, image }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "10px",
        width: "250px",
        padding: "15px",
        textAlign: "center",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
        margin: "10px"
      }}
    >
      <img
        src={image}
        alt="profile"
        style={{
          width: "100px",
          height: "100px",
          borderRadius: "50%"
        }}
      />

      <h3>{name}</h3>
      <p><b>Course:</b> {course}</p>
      <p><b>Year:</b> {year}</p>
    </div>
  );
}

export default StudentCard;