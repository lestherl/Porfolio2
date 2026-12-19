import './App.css'


import Home from './pages/Home'
import Certification from './pages/Cerification'
import Skills from './pages/Skills'
import Education from './pages/Education'
import Experience from './pages/Experience'
import Navbar from './components/navbar'
import {Route,Routes } from 'react-router'

function App() {
  
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element ={<Home/>}/>
      <Route path="/Certification" element={<Certification/>}/>
      <Route path="/Education" element={<Education/>}/>
      <Route path='/Skills' element={<Skills/>}/>
      <Route path='/Experience' element={<Experience/>}/>
    </Routes>
    </>
  )
}

export default App
