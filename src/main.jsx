import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Layout from './Layout.jsx'
import { RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'
import Home from './assets/components/Home/Home'
import About from './assets/components/About/About'
import Contact from './assets/components/Contact/Contact'
import User from './assets/components/User/User'
import Github, { githubInfoLoader } from './assets/components/Github/Github.jsx'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { Route } from 'react-router-dom'
// const router=createBrowserRouter([
//   {
//     path:'/',
//     element:<Layout/>,
//     children:[
//       {
//         path:'/',
//         element:<Home/>
//       },
//       {
//         path:'/about',
//         element:<About/>
//       },
//       {
//         path:'/Contact',
//         element:<Contact/>
//       }
//     ]
// }])
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='' element={<Layout />}>
      <Route path='/' element={<Home />} />
      <Route path='about' element={<About />} />
      <Route path='contact' element={<Contact />} />
      <Route 
       
      path='user/:userid' element={<User />} />
      <Route
      loader={githubInfoLoader}
      path='github'
      element={<Github />} 
      />
    </Route>
  ) 
)
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
