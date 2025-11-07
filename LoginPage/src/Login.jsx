import React, { useState } from 'react'

function App(){
  const [user, setUser] = useState(null);

  const handleLogin = (data, password)=>{
    if(data == 'niraj' && password == 123){
      setUser(data)
    }else{
      alert("invalide");
    }
  }

  const logout = ()=>{
    setUser(null);
  }
  return(
    <>
     {user ? <Dashboard name={user} logout={logout}/> : <Login handleLogin = {handleLogin}/>}
    </>
  );
}



function Login({handleLogin}) {
  const [name, setName] = useState("");
  const [password, setPassword] = useState(""); 
  
  return (
    <>
     <form onSubmit={()=>{handleLogin(name, password)}}>
    <input 
       type="text" 
       placeholder='enter name'
       value={name}
       onChange={(e)=>{setName(e.target.value)}}
    />

     <input 
       type="password" 
       placeholder='enter pass'
       value={password}
       onChange={(e)=>{setPassword(e.target.value)}}
    />

    <button type='submit'>Submit</button>
  </form>
    </>
  )
}

function Dashboard({name, logout}){
  return(
  <div>
    <button onClick={()=>{logout()}}>Log Out</button>
    <h1>hello, {name}</h1>
  </div>
  )
}

export default App
