import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';

import "./App.css";
import Layout from './Components/Layout/Layout';
const App = () => {
  return (
    <>
        <BrowserRouter>
            <Routes>
                <Route element={<Layout/>}>
                    <Route path='/' element={<HomePage/>} />
                    <Route path='cart' element={<CartPage/>}/>
                </Route>
            </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
