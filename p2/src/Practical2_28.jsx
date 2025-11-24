<title>Display a list of employees with their IDs in a table format using map().</title>

const Practical2_28 = () => {
// Step 1: Array of employees
  const employees = [
    { id: 101, name: 'Alice' },
    { id: 102, name: 'Bob' },
    { id: 103, name: 'Charlie' },
    { id: 104, name: 'David' }
  ];

  return (
    <div>
      <h2>Employee List</h2>

      {/* Step 2: Table format using map() */}
      <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Employee ID</th>
            <th>Name</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Practical2_28;
