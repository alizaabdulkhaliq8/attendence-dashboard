import { useState } from "react";
import StudentForm from "./StudentForm.jsx";
import StudentTable from "./StudentTable.jsx";

const Dashboard = () => {
  const [students, setStudents] = useState([]);

  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  return (
    <div className="dashboard">
      <h1>Attendance & Result Dashboard</h1>

      <div className="cards">
        <div className="card">Total Students: {students.length}</div>
        <div className="card">Pass: {students.filter(s => s.result==="Pass").length}</div>
        <div className="card">Fail: {students.filter(s => s.result==="Fail").length}</div>
      </div>

      <StudentForm addStudent={addStudent}/>
      <StudentTable students={students}/>
    </div>
  );
};

export default Dashboard;
