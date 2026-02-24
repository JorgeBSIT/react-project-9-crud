import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'
import Create from './Create'
import Read from './Read'
import Update from './Update'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/Create" element={<Create />}></Route>
        <Route path="/Read/:id" element={<Read />}></Route>
        <Route path="/Update/:id" element={<Update />}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
