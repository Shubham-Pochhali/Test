"use client"
import React, { useState } from 'react'
import Header from "@/Components/Header";
import axios from 'axios';

const page = () => {
      const [users, setusers] = useState([])
      const getUsers = async ()=>{
        const res = await axios.get("https://jsonplaceholder.typicode.com/users")
        const data = res.data
        setusers(data)
      }
  return (
    <><button onClick={getUsers}>
      Get Users
    </button><div>
        <ul>
          {users.map((e) => {
            return <li>{e.username} ---- <a href={
              '/ ${e.id}'
            }>
              Explore
              </a></li>;
          }
          )}
        </ul>
      </div></>
    /*<div>
      <Header/>
    </div>
    <div>
       <h1>marks were {marks}</h1>
      <button onClick={()=>{
        setMarks(33)
      }}>Update</button> 
    </div>*/
  )
}

export default page
