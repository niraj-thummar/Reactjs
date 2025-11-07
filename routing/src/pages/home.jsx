import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const navigae = useNavigate();
    function handleClick(){
        navigae('/About');
    }
  return (
    <div>
      <p>Home page</p>
      <button onClick={handleClick}>
        Move To About Page
      </button>
    </div>
  )
}

export default Home
