import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

function StuDetail() {
  const { ele } = useParams();
  const [data, setData] = useState({});
  const [faculty, setFaculty] = useState({});
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();

  const updateData = () => {
    fetch('https://6881bc2266a7eb81224bb32e.mockapi.io/student/' + ele, {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(faculty)
    })
      .then((res) => { res.json() })
      .then(() => { navigate('/student/') })
  }

  useEffect(() => {
    fetch('https://6881bc2266a7eb81224bb32e.mockapi.io/student/' + ele)
      .then(res => res.json())
      .then(res => setData(res));
  }, [ele]);

  function manageDelete() {
    const mssg = confirm("Are you sure?");
    if (mssg) {
      fetch('https://6881bc2266a7eb81224bb32e.mockapi.io/student/' + ele, { method: "DELETE" })
        .then(res => res.json())
        .then(() => { navigate('/student/' + ele) });
    }
  }

  

  return (
    <>
      <div>
        <img src={data.avatar} alt={data.name} height={200} />
        <h4>ID: {data.id}</h4>
        <h3>Name: {data.name}</h3>
        <Link to={'/student'} className='btn btn-primary'>Back</Link>
        <button className='btn btn-danger' onClick={() => (manageDelete())}>Delete</button>
        <button className='btn btn-info' onClick={() => {setShowForm(true)}}>Update</button>

        {
          showForm && (
            <div>
              <div class="mb-3">
                <label for="name" class="form-label">Name</label>
                <input onChange={(e) => { setFaculty({ ...faculty, name: e.target.value }) }} type="text" class="form-control" id="name" />

              </div>
              <div class="mb-3">
                <label for="avatar" class="form-label">avatar</label>
                <input onChange={(e) => { setFaculty({ ...faculty, avatar: e.target.value }) }} type="text" class="form-control" id="avatar" />
              </div>

              <button onClick={() => { updateData() }} type="submit" class="btn btn-primary">Submit</button>
            </div>
          )
        }
      </div>

    </>
  );
}

export default StuDetail;
