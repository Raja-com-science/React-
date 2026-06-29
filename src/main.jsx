import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import "bootstrap/dist/css/bootstrap.min.css";
import App from './routes/App.jsx'
import Bag from './routes/bag.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './routes/home.jsx'
import {Provider} from "react-redux";
import myntraStore from './store/index.js'

const router= createBrowserRouter([
  {path: "/", element: <App />, children:[
    {path: "/bag", element: <Bag />},
    {path: "/", element: <Home />},
  ]},
]);



createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={myntraStore}>
    <RouterProvider router={router}></RouterProvider>
    </Provider>
  </React.StrictMode>,
)
