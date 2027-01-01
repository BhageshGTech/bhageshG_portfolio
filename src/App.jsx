import React from 'react'
import './App.css'
import Navbar from"./templates/navbar"
import Footer from './templates/footer'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home'
import Skills from './templates/skills'
import Projects from './templates/project'
import Contact from './templates/Contact'



function App() {


  return (
    <>
    <Navbar/>
    <div className='app container-fluid'>
    
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/skills' element={<Skills/>}/>
      <Route path='/project' element={<Projects/>}/>
      <Route path='/Contact' element={<Contact/>}/>
    
    </Routes>
    </div>
    <Footer/>
    </>
  )
}

export default App
