import React from "react";
function Abc(){
  return(
    <>
      how are you!!
    </>
  );
}

const n = 'niraj';
const Bcd = ()=>{
    return(
        <>
          hello from abc
        </>
    );
}

function InnerComponant(prop){
  return(
    <>
    <h5>name:{prop.name}</h5>
    </>
  );
} 

class HelloFrd extends React.Component{
  render(){
    return(
      <>
      kem chho;
      </>
    );
  }
}

export {Abc, Bcd, n, InnerComponant, HelloFrd};