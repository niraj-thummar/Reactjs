import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

function StudentList() {
  const [student, setStudent] = useState([]);
  const apiUrl = 'https://6881bc2266a7eb81224bb32e.mockapi.io/student';

  const fetchStudent = () => {
    fetch(apiUrl)
      .then((res) => res.json())  
      .then((data) => setStudent(data))  
  };

  const handleDelete = (id) => {
    fetch(apiUrl + '/' + id, {
      method: 'DELETE'
    })
    .then(() => fetchStudent())  
  }

  useEffect(() => {
    fetchStudent();
  }, []);

  return (
    <div>
      <Link to={'/form'}>
        <button>ADD</button>
      </Link>
      
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>ID</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {
            student.map((stu) => (
              <tr key={stu.id}>
                <td>{stu.name}</td>
                <td>{stu.email}</td>
                <td>{stu.id}</td>
                <td>
                  <Link to={`/form/${stu.id}`}>
                    <button>EDIT</button>
                  </Link>

                  <button onClick={() => handleDelete(stu.id)}>DELETE</button>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  )
}

export default StudentList;
