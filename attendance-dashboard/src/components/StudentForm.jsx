import { useState } from "react";

const StudentForm = ({ addStudent }) => {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState("");
  const [marks, setMarks] = useState("");

  const handleSubmit = () => {
    if(!name || !attendance || !marks){
      alert("Sab fields fill karo");
      return;
    }

    const result = marks >= 40 ? "Pass" : "Fail";

    addStudent({ name, attendance, marks, result });

    setName(""); setAttendance(""); setMarks("");
  };

  return (
    <div className="form">
      <input placeholder="Student Name" value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder="Attendance %" value={attendance} onChange={e=>setAttendance(e.target.value)} />
      <input placeholder="Marks" value={marks} onChange={e=>setMarks(e.target.value)} />
      <button onClick={handleSubmit}>Add Student</button>
    </div>
  );
};

export default StudentForm;
