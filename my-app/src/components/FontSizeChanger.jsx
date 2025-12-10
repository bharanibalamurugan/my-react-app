import React from 'react'
import { useState } from 'react'

function FontSizeChanger() {
    const[size,setSize]=useState(16)
  return (
    <div>
        <p style={{fontSize:`${size}px` ,color:'green'}}>
            Welcome to KCE
            </p>
            <button onClick={()=>setSize(size+2)}>👍</button>
            <button onClick={()=>setSize(size-2)}>👎</button>


      
    </div>
  )
}

export default FontSizeChanger
