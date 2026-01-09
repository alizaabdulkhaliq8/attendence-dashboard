const StudentTable = ({ students }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Attendance %</th>
          <th>Marks</th>
          <th>Result</th>
        </tr>
      </thead>
      <tbody>
        {students.map((s,i)=>(
          <tr key={i} className={s.result==="Pass" ? "pass" : "fail"}>
            <td>{s.name}</td>
            <td>{s.attendance}</td>
            <td>{s.marks}</td>
            <td>{s.result}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default StudentTable;
