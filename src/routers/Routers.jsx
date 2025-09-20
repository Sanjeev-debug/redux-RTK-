import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from '../layout/Layout'
import Counter from '../pages/Counter'
import Card from '../pages/Card'

const Routers = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
        <Route path='/' element={<Layout/>} >
            <Route path='/' element={<Counter/>}  />
            <Route path='/card' element={<Card/>}  />
        </Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default Routers