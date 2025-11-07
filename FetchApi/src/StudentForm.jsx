import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function StudentForm() {
  const [student, setStudent] = useState({ name: "", email: "" });
  const navigate = useNavigate();
  const { id } = useParams();
  const apiUrl = "https://6881bc2266a7eb81224bb32e.mockapi.io/student";

  useEffect(() => {
    if (id) {
      fetch(apiUrl + "/" + id)   
        .then((res) => res.json())
        .then((data) => setStudent(data))
    }
  }, [id]);

  const sendData = () => {
    const method = id ? "PUT" : "POST"; 
    const url = id ? apiUrl + "/" + id : apiUrl;

    fetch(url, {
      method: method,
      headers: { "content-type": "application/json" },
      body: JSON.stringify(student),
    })
      .then((res) => res.json())
      .then(() => navigate("/"))
  };

  return (
    <div>
      <h2>{id ? "Edit Student" : "Add Student"}</h2>

      <div className="mb-3">
        <label htmlFor="name" className="form-label">Name</label>
        <input 
          value={student.name}
          onChange={(e) => setStudent({ ...student, name: e.target.value })}
          type="text" 
          className="form-control" 
          id="name" 
        />
      </div>

      <div className="mb-3">
        <label htmlFor="email" className="form-label">Email</label>
        <input 
          value={student.email}
          onChange={(e) => setStudent({ ...student, email: e.target.value })}
          type="text" 
          className="form-control" 
          id="email" 
        />
      </div>

      <button 
        onClick={sendData} 
        type="button" 
        className="btn btn-primary"
      >
        {id ? "EDIT" : "Submit"}
      </button>
    </div>
  );
}

export default StudentForm;
