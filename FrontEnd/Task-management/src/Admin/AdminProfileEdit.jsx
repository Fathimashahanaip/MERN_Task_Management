import { Grid } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'

const AdminProfileEdit = () => {

    const [Admin, setAdmin] = useState({})
    const [Editadmin, setEditadmin] = useState({  firstname: "",
  lastname: "",
  gender: "",
  companyname: "",
  email: ""})

    const adminid=localStorage.getItem("adminid")




useEffect(() => {
    const editprofile=async () => {
        try {
            const admin=await axios.get(`http://localhost:5000/api/admin/adminid/${adminid}`)
            console.log(admin.data)
            setAdmin(admin.data)
            setEditadmin(admin.data)

            
        } catch (error) {
            console.log(error,"error while view Admin")
            
        }
        
        
    }
    editprofile()



}, [adminid])


    const handleChange=(e)=>{
        
      setEditadmin({...Editadmin,[e.target.name]:e.target.value})
    }

    const handleSubmit=async(e) => {
        e.preventDefault()
        try {
             const editadmin=await axios.put(`http://localhost:5000/api/admin/updateadmin/${adminid}`,Editadmin)
        console.log(editadmin.data)
       
            
        } catch (error) {
            console.log(error,"error while editing")
            
        }
       
      
        
    }


    
  return (
    <div>

            <>
      {/*


        This example requires updating your template:

        ```
        <html class="h-full bg-white">
        <body class="h-full">
        ```
      */}
      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8 bg-[#f4f2e2]">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          {/* <img
            alt="Your Company"
            src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
            className="mx-auto h-10 w-auto"
          /> */}
          <h2 className="mt-5 text-center text-2xl/9 font-bold tracking-tight text-[#a56400]">
        Edit Profile
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form action="#" method="POST" className="space-y-6" onSubmit={handleSubmit} >
            <Grid container columnSpacing={1}>
                <Grid>
               <div>
              <label
                htmlFor="fname"
                className="block text-sm/6 font-medium text-[#a56400]"
              >
                First name
              </label>
              <div className="mt-2">
                <input
                value={Editadmin.firstname}
               
                  id="fname"
                  onChange={handleChange}
                  name="firstname"
                  type="text"
                  required
                  autoComplete="fname"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>
            </Grid>
            <Grid size={6}>
               <div>
              <label
              
                className="block text-sm/6 font-medium text-[#a56400]"
              >
                Last name
              </label>
              <div className="mt-2">
                <input
                
   onChange={handleChange}
                  id="lname"
                  value={Editadmin.lastname}
                  name="lastname"
                  type="text"
                  required
                  autoComplete="lname"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>
            </Grid>
            </Grid>



            <div className="mb-4">
  <label className="block text-sm font-medium text-[#a56400] mb-2">
    Gender
  </label>
  <div className="flex items-center gap-6">
    <label className="flex items-center gap-2">
      <input
   onChange={handleChange}   
       checked={Editadmin.gender=='Male'}

        type="radio"
        name="gender"
        value="Male"
        className="h-4 w-4 text-[#a56400] focus:ring-blue-500"
        required
      />
      <span className="text-[#a56400]">Male</span>
    </label>

    <label className="flex items-center gap-2">
      <input
      onChange={handleChange}
      checked={Editadmin.gender=='Female'}
        type="radio"
        name="gender"
        value="Female"
        className="h-4 w-4 text-[#a56400] focus:ring-pink-500"
      />
      <span className="text-[#a56400]">Female</span>
    </label>

    <label className="flex items-center gap-2">
      <input
     onChange={handleChange}
       checked={Editadmin.gender=='Other'}
        type="radio"
        name="gender"
        value="Other"
        className="h-4 w-4 text-[#a56400] focus:ring-gray-500"
      />
      <span className="text-[#a56400]">Other</span>
    </label>
  </div>
</div>



            <div>
              <label
                htmlFor="cname"
                className="block text-sm/6 font-medium text-[#a56400]"
              >
                Company name
              </label>
              <div className="mt-2">
                <input
                onChange={handleChange}
                  id="cname"
                  value={Editadmin.companyname}
                  name="companyname"
                  type="text"
                  required
                  autoComplete="cname"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm/6 font-medium text-[#a56400]"
              >
                Email address
              </label>
              <div className="mt-2">
                <input
                onChange={handleChange}
                value={Editadmin.email}
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>




            {/* <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm/6 font-medium text-[#a56400]"
                >
                  Password
                </label>
                <div className="text-sm">
                  <a
                    href="#"
                    className="font-semibold text-[#a56400] hover:text-gray-900"
                  >
                    Forgot password?
                  </a>
                </div>
              </div> */}
              {/* <div className="mt-2">
                <input
                onChange={handleChange}
                  id="password"
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div> */}

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-[#a56400] px-3 py-1.5 text-sm/6 font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Edit Profile
              </button>
            </div>
          </form>
{/* 
          <p className="mt-10 text-center text-sm/6 text-gray-500">
            Already a member? 
            <a
              href="#"
              className="font-semibold text-[#a56400] hover:text-gray-500"
            >
               Sign in
            </a>
          </p> */}
        </div>
      </div>
    </>
    </div>
  )
}

export default AdminProfileEdit


