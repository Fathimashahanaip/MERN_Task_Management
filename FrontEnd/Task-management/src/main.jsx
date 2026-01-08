// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' 
import {React,StrictMode} from "react";       
import App from './App.jsx'
import {BrowserRouter,Route, Routes} from 'react-router-dom'
import AdminRegister from './Admin/AdminRegister.jsx';
import Nav from './Admin/Nav.jsx';
import Userreg from './User/Userreg.jsx';
import Login from './Login/Login.jsx';
import UserNav from './User/userNav.jsx';
import Adminprofileview from './Admin/Adminprofileview.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import AdminProfileEdit from './Admin/AdminProfileEdit.jsx';
import AdminEdituser from './Admin/AdminEdituser.jsx';
import AdminviewUsers from './Admin/AdminviewUsers.jsx';



createRoot(document.getElementById('root')).render(
  <StrictMode>


    <BrowserRouter>


 <App/>

</BrowserRouter>
  

  </StrictMode>,
)
