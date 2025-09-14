import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ClassCounter from './Component/ClassCounter'
import FunctionalCounter from './Component/FunctionalCounter'

function App() {

  return (
    <div>
  <h1 className="main-heading">Assignment-2 Counter Application</h1>
   <div className='row'>
   <ClassCounter/>
   <FunctionalCounter/>
   </div>
    </div>
   
  )
}

export default App
