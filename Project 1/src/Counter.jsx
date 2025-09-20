import { useState } from "react";
import React from "react";


function Counter() {

    const [count,setCount] = useState(0);

  const inc = () => {
    setCount(count+1);
    console.log(count);
  }

  const dec = () => {
    
      setCount(count-1);
      console.log(count);
    
  }

  const res = () => {
    setCount(0);
    console.log(count);
  }
  
  return (

    <>

    <h1 id="title">Counter</h1>
        <div className="container">
    
    <h1 id="label">{count}</h1>

    <div id="btnc">

    <button className="btn greenColor" onClick = {inc}>Increment</button>
    <button className="btn blueColor" onClick = {res} >Reset</button>
    <button className="btn redColor" onClick = {dec} >Decrement</button>

    </div>

  </div>

  </>
  )
}

export default Counter;