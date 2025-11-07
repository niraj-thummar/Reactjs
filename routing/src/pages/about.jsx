import React from 'react'
import { Outlet, useNavigate } from 'react-router-dom'

const About = () => {
    const navigate = useNavigate(); 
    function handleClick(){
        navigate('/Home');
    }
  return (
    <div>
      <p>about page</p>
      <button onClick={handleClick}>
        move to home page
      </button>
      <Outlet/>
    </div>
  )
}

export default About
