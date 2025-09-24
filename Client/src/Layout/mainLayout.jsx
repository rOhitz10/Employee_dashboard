import React, { lazy, Suspense } from 'react'
import Header from '../Components/Header'
import Sidebar from '../Components/Sidebar'
// import Dashboard from '../Pages/Dashboard'
const Dashboard = lazy(()=> import('../Pages/Dashboard'))



function MainLayout() {
  return (

    <div>
       <Header title='Employee Dashboard'/>
       <div style={{display:"flex"}}>
        <Sidebar /> 

       <Suspense fallback={<h1>Loading...</h1>}>
        <Dashboard />                                                                                         
       </Suspense>
       </div>
    </div>
  )
}

export default MainLayout