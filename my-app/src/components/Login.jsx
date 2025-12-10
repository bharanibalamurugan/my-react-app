import React from 'react'
import { useState } from 'react'

function Login() {
    const[form,setForm]=useState({
        username:'',
        password:'',
        gender:'',
        skills: { java: false, cpp: false, chash: false },
        fruit: "banana",
        comments: "enter your comment here",

    })


    
  return (
    <div>
         {/* Username */}
      <input
        type="text"
        placeholder="Enter username"
        value={form.username}
        onChange={(e) => setForm({ ...form, username: e.target.value })}
      />
      <p>Username: {form.username}</p>
      
      
    </div>
  )
}

export default Login
