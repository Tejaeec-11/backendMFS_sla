import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Counter from '../components/Counter'
import AddToCards from '../components/AddToCards'
import NavBar from '../components/NavBar'

const AppRoutes = () => {
  return (
   <>
   <NavBar />
   <Routes>
    <Route path='/' element={<Counter/>} />
     <Route path='/cards' element={<AddToCards/>} />
   </Routes>
   </>
  )
}

export default AppRoutes