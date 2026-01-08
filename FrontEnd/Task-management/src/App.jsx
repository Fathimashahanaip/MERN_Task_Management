import React from "react";
// import Nav from "./Admin/Nav";
import './index.css'
import Nav from "./Admin/Nav";
import Login from "./Login/Login";
// import Register from "./Admin/AdminRegister";
import AdminRegister from "./Admin/AdminRegister";
import Userreg from "./User/Userreg";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Adminprofileview from "./Admin/Adminprofileview";
import Ahome from "./Admin/Ahome";
// import Carousel from "./Admin/Carousel";
import HomeCarousel from "./Admin/HomeCarousel";
import AdminviewUsers from "./Admin/AdminviewUsers";
import AdminProfileEdit from "./Admin/AdminProfileEdit";
import AdminEdituser from "./Admin/AdminEdituser";
import UserNav from "./User/userNav";
import Projectsview from "./Admin/Projectsview";
import AddnewProjects from "./Admin/AddnewProjects";

import Viewprojectdata from "./Admin/Viewprojectdata";
import Editproject from "./Admin/Editproject";
import Taskview from "./Admin/Taskview";
import Task from "./Admin/Task";
import TaskSeemore from "./Admin/TaskSeemore";
import { AddTask } from "@mui/icons-material";
import AddTasks from "./Admin/AddTasks";
import EditTask from "./Admin/EditTask";
import Userprofileview from "./User/Userprofileview";
import UserprofileEdit from "./User/UserprofileEdit";
import UserviewTasks from "./User/UserviewTasks";
import Taskseemore from "./User/Taskseemore";
import Userprojectview from "./User/Userprojectview";
import Userprojectviewdata from "./User/Userprojectviewdata";
import UserProjecttaskview from "./User/UserProjecttaskview";
import UserviewprojectTask from "./User/UserviewprojectTask";
import Updatestatus from "./User/updatestatus";




function App() {
  return (
    <div>
{/* <Nav/> */}
{/* <Login/> */}
{/* <Ahome/> */}
{/* <HomeCarousel/> */}
{/* <AdminviewUsers/> */}

{/* <AdminRegister/> */}
{/* <Userreg/> */}
{/* <Adminprofileview/> */}

<Routes>
  <Route path='/adminreg' element={<AdminRegister/>}></Route>
  <Route path='/adminav/:id' element={<Nav/>}></Route>
{/* <Route  path='/adminviewusers' element={<AdminviewUsers/>}></Route> */}
<Route path='/adminviewusers/:id' element={<AdminviewUsers/>}></Route>
<Route path="/adminprojects/:id"element={<Projectsview/>}></Route>
<Route path="/adminaddproject/:id" element={<AddnewProjects/>}></Route>
<Route path="/projectview/:id" element={<Viewprojectdata/>}></Route>
<Route path="/editproject/:id" element={<Editproject/>}></Route>
  <Route path="/admintaskview/:id" element={<Taskview/>}></Route>
  <Route path="/admintask/:id" element={<Task/>}></Route>
  <Route path="/tasksee/:id" element={<TaskSeemore/>}></Route>
  <Route path="/addtask/:id" element={<AddTasks/>}></Route>
  <Route path="/edittask/:id" element={<EditTask/>}></Route>

  <Route path='/adminprofileview/:id' element={<Adminprofileview/>}></Route>
<Route path='/adminprofileedit/:id' element={<AdminProfileEdit/>}></Route>
<Route path='/adminedituser/:id' element={<AdminEdituser/>}></Route>

  <Route path='/userreg/:id' element={<Userreg/>}></Route>
  <Route path='/usernav/:id' element={<UserNav/>}></Route>
  <Route path="/userprofileview/:id" element={<Userprofileview/>}></Route>
  <Route path="/userprofileedit/:id" element={<UserprofileEdit/>}></Route>
  <Route path="/userviewtask/:id" element={<UserviewTasks/>}></Route>
  <Route path="/usertaskviewmore/:id" element={<Taskseemore/>}></Route>
  <Route path="/userviewprojects" element={<Userprojectview/>}></Route>
  <Route path="/userprojectdata/:id" element={<Userprojectviewdata/>}></Route>
  <Route path="/userviewprojecttask/:projectId/:userId" element={<UserProjecttaskview/>}></Route>
  <Route path='/userprojectviewtask/:id' element={<UserviewprojectTask/>}></Route>
  <Route path="userupdatestatus/:id" element={<Updatestatus/>}></Route>

  <Route path='/login' element={<Login/>}></Route>



 
</Routes>


    </div>

  )
}

export default App;

