import React from 'react'
function calculate(r){
    return 3.14*r*r;
}

function Circle() {
  return (
    <div>
      <p>the area of the circle is {calculate}(10)</p>
    </div>
  )
}
export default Circle