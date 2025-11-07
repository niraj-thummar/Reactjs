
import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function FormMake() {
  const [faculty, setFacult] = useState({});
  const navigate = useNavigate();
  const sendData = () => {
    fetch('https://6881bc2266a7eb81224bb32e.mockapi.io/student', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(faculty)
    })
      .then((res) => res.json())
      .then(() => { navigate('/student') })
  }

  return (
    <div>

      <div>
        <div class="mb-3">
          <label for="name" class="form-label">Name</label>
          <input onChange={(e)=>{setFacult({...faculty , name: e.target.value})}} type="text" class="form-control" id="name" />

        </div>
        <div class="mb-3">
          <label for="avatar" class="form-label">avatar</label>
          <input onChange={(e)=>{setFacult({...faculty , avatar: e.target.value})}} type="text" class="form-control" id="avatar" />
        </div>

        <button onClick={()=>{sendData()}} type="submit" class="btn btn-primary">Submit</button>
      </div>

    </div>
  )
}

export default FormMake
