import React from 'react'
import { useState } from 'react'

function Toggle() {
    const[show,setShow]=useState(false)
  return (
    <div>

      <button onClick={()=>setShow(!show)}>
        {show ? "Hide":"show"}
      </button>
      {show && <p>Welcome to kce</p>}
    </div>
  )
}

export default Toggle
