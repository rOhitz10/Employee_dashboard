import { Route, Router, Routes, } from "react-router-dom"
import Dashboard from "./Pages/Dashboard"
import MainLayout from "./Layout/mainLayout"
import EmployeeDetail from "./Pages/EmployeeDetail"


function App() {
  return (
  
  <Routes>
    <Route path="/" element={<MainLayout />} />
    <Route path="/employee-detail" element={<EmployeeDetail />} />
  </Routes>
  )
}

export default App
