
import React,{ useState } from 'react';
function User() {
const[name,setName]=useState('John');
  return (
    <div>
        <input type='text'
        placeholder='enter name'
        onChange={(e)=>setName(e.target.value)}
        />
        <p>User Name:{name}</p>
        
      
    </div>
  )
}

export default User
