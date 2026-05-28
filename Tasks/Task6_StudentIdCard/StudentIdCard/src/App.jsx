import StudentCard from "./StudentCard";

function App() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      
      <StudentCard
        name="Darshan"
        course="CSE"
        year="4th Year"
        image="https://via.placeholder.com/100"
      />

      <StudentCard
        name="Rahul"
        course="ISE"
        year="2nd Year"
        image="https://via.placeholder.com/100"
      />

      <StudentCard
        name="Arjun"
        course="ECE"
        year="4th Year"
        image="https://via.placeholder.com/100"
      />

    </div>
  );
}

export default App;