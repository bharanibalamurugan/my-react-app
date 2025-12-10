import React, { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'

function FetchData() {
    const[data,setData]=useState([]);
    const[loading,setLoading]=useState(true);
    useEffect(()=>{
        setTimeout(()=>axios.get('https://jsonplaceholder.typicode.com/users')
        .then((response)=>{
            setData(response.data);
            setLoading(false);
        })
        .catch(error=>{
            console.log(error);
            setLoading(true);
        }),3000)
    },[]);
  return (
    <div>
        {
        loading ? <p>Loading</p> : data.map((res,id)=>(
            <p key={id}>{res.name}-{res.email}</p>       
         ))
        }
    </div>
  )
}

export default FetchData
