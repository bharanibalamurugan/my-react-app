import React from 'react'
import cars from './Cars'


function Car() {
    
  return (
    <div>
         <h1>Car Info</h1>
    <table border={2}>
      <tr>
      
        
          <td>Name</td>
          <td>Color</td>
          <td>Image</td>
        
     
      </tr>
      <tbody>
        {
          cars.map((car,index)=>(
            <tr key={index}>
              <td>Name:{car.name}</td>
              <td>Author:{car.Author}</td>
              <td><img src={car.url} height={250} width={250}/></td>

            </tr>
          ))
        }
      </tbody>
    </table>
    </div>
  )
}
export default Car