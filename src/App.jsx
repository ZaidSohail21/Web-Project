import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Home } from 'lucide-react'
import Home1 from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import AboutIMS from './pages/About'
import ContactUs from './pages/ContactUs'
import BlogPage from './pages/Blog'
import NotFoundPage from './pages/NotFound'

function App() {
  
  return (
    <>
      <Routes>
        <Route path="/" element={<Home1 />} />
         <Route path="/about" element={<AboutIMS />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}

export default App
