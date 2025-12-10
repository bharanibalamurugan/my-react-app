import React from 'react'

function Profile({props}) {
  return (
    <div>
        <p>Name:{props.name}</p>
        <p>department:{props.dept}</p>
        <p>college:{props.college}</p>

      
    </div>
  )
}

export default Profile

