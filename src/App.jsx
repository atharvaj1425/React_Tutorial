import React from 'react'
import { use } from 'react';
import { useState } from 'react';

const App = () => {
  const [username, setUsername] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const submitHandler = (e) => {
    e.preventDefault();
    console.log(username)
    setUsername('')
    setFirstName('')
    setLastName('')
  }
  return (
    <div>
      <form onSubmit={(e) => {
        submitHandler(e)
      }}>
        <input 
        value={username}
        onChange={(e) => {
          setUsername(e.target.value)
        }}
        className='border-4 px-4 py-3 border-black mt-10 ml-10' 
        type='text' 
        placeholder='Enter your username'
        ></input>
        <br></br>
        <input 
        value={firstName}
        onChange={(e) => {
          setFirstName(e.target.value)
        }}
        className='border-4 px-4 py-3 border-black mt-10 ml-10' 
        type='text' 
        placeholder='Enter your first name'
        ></input>
        <br></br>
        <input 
        value={lastName}
        onChange={(e) => {
          setLastName(e.target.value)
        }}
        className='border-4 px-4 py-3 border-black mt-10 ml-10' 
        type='text' 
        placeholder='Enter your last name'
        ></input>
        <button type='submit' className='ml-10 mt-5 px-4 py-3 bg-emerald-600 border-2 border-black border-rounded font-semibold'>Submit</button>
      </form>
    </div>
  )
}

export default App
