import React, { useEffect, useState } from 'react'

const WindowSize = () => {
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    useEffect(()=>{
        function handleResize(){
            setWindowWidth(window.innerWidth);
        }
        window.addEventListener('resize', handleResize);

        return ()=>{
            window.removeEventListener('resize', handleResize);
        };
    })
  return (
    <div>
        <h1>width: {windowWidth}</h1>
    </div>
  )
}

export default WindowSize
