import React, { useEffect, useState } from 'react'

const Fatch = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        fetch('https://6881bc2266a7eb81224bb32e.mockapi.io/student')
        .then(res=>res.json())
        .then(res=>setStudents(res))
        setLoading(false); 
    },[]);
  return (
    <div>
        {
            loading ? (
                <h1>loading...</h1>
            ) : (
                <ul>
                    {
                      students.map(temp => {
                        return <li key={temp.id}>{temp.name}</li>
                      })                      
                    } 
                </ul>
            ) 
        }
    </div>
  )
}

export default Fatch
