import React from 'react'
import Attendance from './pages/Attendance';
import Users from './pages/Users';
import { BrowserRouter,Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
          <Route path='/' element={ <HomePage/> } />
          <Route path='/attendance' element={ <Attendance/> } />
          <Route path='/users' element={ <Users/> } />
      </Routes>
    </BrowserRouter>
  )
}

export default App;