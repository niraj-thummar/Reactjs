import React, { useState } from "react";

const StudentTable = () => {
  const [students, setStudents] = useState([]);

  
  fetch("https://6881bc2266a7eb81224bb32e.mockapi.io/student")
    .then((res) => res.json())
    .then((res) => setStudents(res));

  return (
    <div>
    <table border={1}>
      <thead>
        <tr>
          <th>Id</th>
          <th>Name</th>
        </tr>
      </thead>
      <tbody>
        {
             students.map((temp) => {
              return (
                <tr key={temp.id}>
                  <td>{temp.id}</td>
                  <td>{temp.name}</td>
                </tr>
              );
            })
        }
      </tbody>
    </table>
    </div>
  );
};

export default StudentTable;
