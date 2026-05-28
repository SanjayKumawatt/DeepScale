import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import Infrastructure from './Pages/Infrastructure'
import Company from './Pages/Company'
import PlatformAccess from './Pages/PlatformAccess'
import DashboardDemo from './Components/Dash'
import ReachUs from './Pages/ReachUs'
import PrivacyPolicy from './Pages/Privacy'
import TermsOfUse from './Pages/Terms'

const App = () => {

  const router=createBrowserRouter([
    {
      path:"/",
      element:<AppLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:"/infrastructure",
          element:<Infrastructure/>
        },
        {
          path:"/company",
          element:<Company/>
        },
        {
          path:"/platform-access",
          element:<PlatformAccess/>
        },
        
        {
          path:"/reach-us",
          element:<ReachUs/>
        },
        {
          path:"/privacy-policy",
          element:<PrivacyPolicy/>
        },
        {
          path:"/terms",
          element:<TermsOfUse/>
        },
        
      ]
    }
  ])
  
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App