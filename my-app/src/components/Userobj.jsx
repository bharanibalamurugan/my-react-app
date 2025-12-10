import React from 'react'
import { useState } from 'react'
function Userobj() {
    const[user,setUser]=useState({name:'',age:''})
  return (
    <div>
        <input type='text'
        placeholder='enter name'
        onChange={(e)=>setUser({...user,name:e.target.value})}
        />
        <input type='text'
        placeholder='enter age'
        onChange={(e)=>setUser({...user,age:e.target.value})}
        />
        <p>User name:{user.name}</p>
        <p>age:{user.age}</p>
      
    </div>
  )
}

export default Userobj
