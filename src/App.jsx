import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MyForm from '../components/MyForm'
import StaffList from '../components/StaffList'
import {Routes, Route, BrowserRouter}from 'react-router-dom'

function App() {

  const [loadListValue, setLoadListValue] = useState(1);

  return (
    <div>
      <div className="form-container">
        <Routes>
          {<Route path = '/staff' element = <MyForm refreshList={() => setLoadListValue(prev => prev+1)} />/>}
          {<Route path = '/staff/:id' element = <MyForm refreshList={() => setLoadListValue(prev => prev+1)} />/>}
        </Routes>
      </div>

      <div className="list-container">
        <StaffList
          loadList={loadListValue}
        />
      </div>
    </div>
  )
}

export default App
