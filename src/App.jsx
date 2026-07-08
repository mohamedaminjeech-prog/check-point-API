import React from 'react'
import Navigation from './components/Navigation'
import { Route, Routes } from 'react-router-dom'
import UserList from './components/UserList'
import DonneUser from './components/DonneUser'

const App = () => {
  return (
    <div>
      <Navigation />
      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/DonneUser/:id" element={<DonneUser  />} />
      </Routes>
    </div>
  )
}

export default App