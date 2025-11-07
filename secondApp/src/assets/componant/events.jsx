function Button(){
    return(
        <>
          <input type="text" onChange={()=>{console.log("cahnged")}}/>
          <p onMouseOver={()=>{alert('hiiii')}}>hello Niraj</p>
          <button onClick={handleClick}>Click Me</button>
        </>
    );
}



function handleClick(){
    alert("button is clicked");
}
export {Button};    