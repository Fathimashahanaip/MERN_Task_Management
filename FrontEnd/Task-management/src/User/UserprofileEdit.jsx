import { Grid, TextField } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const UserprofileEdit = () => {
    const [profile, setprofile] = useState({})
    const [editprofile, seteditprofile] = useState({firstname:"",lastname:"",address:"",gender:"",dob:"",qualification:"",workposition:"",email:""})
    const navigate=useNavigate()
    const {id}=useParams()
    useEffect(() => {
        const userprofil=async () => {
            try {

                const res=await axios.get(`http://localhost:5000/api/user/userbyid/${id}`)
                setprofile(res.data)

                seteditprofile(res.data)
                console.log(res.data,"data to be edited")
                
            } catch (error) {
                
                console.log(error,"error while geting data")
            }
            
        }
        userprofil()
   
    }, [id])
    
    const handleChange=(e)=>{
        seteditprofile({...editprofile,[e.target.name]:e.target.value})

    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        const profileedit=async (id) => {
            try {
               const { password, ...safeUpdate } = editprofile;
                const res=await axios.put(`http://localhost:5000/api/user/userupdate/${id}`,safeUpdate)
               
          const { password: pwd, ...updated } = res.data;
    seteditprofile(updated);
    setprofile(updated);
                
                console.log(editprofile,"data to be edited")
                console.log(res.data,"data edited successfully")
                // console.log("the id is",`${id}`)
                navigate(`/userprofileview/${id}`)
              
            } catch (error) {
                console.log(error,"error while editing")
                
            }
            
        }
        profileedit(id)

    }
  return (
    <div>
             <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8 bg-[#f4f2e2]">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          {/* <img
            alt="Your Company"
            src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
            className="mx-auto h-10 w-auto"
          /> */}
          <h2 className="mt-5 text-center text-2xl/9 font-bold tracking-tight text-[#a56400]">
            Sign up 
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form  method="POST" className="space-y-6" onSubmit={handleSubmit}>
            <Grid container columnSpacing={1}>
                <Grid>
               <div>
              <label
              
                className="block text-sm/6 font-medium text-[#a56400]"
              >
                First name
              </label>
              <div className="mt-2">
                <input
                onChange={handleChange}
                  id="firstname"
                  name="firstname"
                  type="text"
                  required
                  value={editprofile.firstname}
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
                  id="lastname"
                  name="lastname"
                  type="text"
                  required
                  value={editprofile.lastname}
                  autoComplete="lname"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>
            </Grid>
            </Grid>

            <div>
              <label
               
                className="block text-sm/6 font-medium text-[#a56400]"
              >
                Address
              </label>
              <div className="mt-2">
                <TextField
                onChange={handleChange}
                  id="address"
                  name="address"
                  value={editprofile.address}
                  required
                  autoComplete="address"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <label
                
                className="block text-sm/6 font-medium text-[#a56400]"
              >
                Qualification
              </label>
              <div className="mt-2">
                <input
                onChange={handleChange}
                  id="qualification"
                  name="qualification"
                  type="text"
                  required
                  value={editprofile.qualification}
                  autoComplete="qualification"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>
<div className="w-64">
  <label  className="mb-2 text-sm font-medium text-[#a56400] w-full ">
    Job Role
  </label>
  <select
    id="options"
    name="workposition"
    value={editprofile.workposition}
    onChange={handleChange}
    className="w-full rounded-lg border border-white  bg-white p-2.5 text-sm text-[#a56400] shadow-sm focus:border-[#a56400]-500 focus:ring focus:ring-[#a56400]"
  >
    <option value="">----select job role----</option>
    <option value="Accountant">Accountant</option>
    <option value="frond-end developer">Frond-end developer</option>
    <option value="backend developer">Backend developer</option>
    <option value="tester">Tester</option>
    <option value="senior software Engineer">senior software Engineer</option>
    <option value="junior software developer">junior software developer</option>




  </select>
</div>
{/* <div className="mb-4">

  <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
  <div className="flex items-center gap-6">
    
      <label className="flex items-center gap-2">
   
    <input type="radio" name="gender" value="Male" required  className="h-4 w-4 text-blue-600 focus:ring-blue-500"/>
    <span>Male</span>
    </label>
    </div>

  
  <div className="flex items-center gap-6">
    
      <label className="flex items-center gap-2">
   
    <input type="radio" name="gender" value="Female" required  className="h-4 w-4 text-blue-600 focus:ring-blue-500"/>
    <span>FeMale</span>
    </label>
    </div>
  <div className="flex items-center gap-6">
    
      <label className="flex items-center gap-2">
   
    <input type="radio" name="gender" value="Other" required  className="h-4 w-4 text-blue-600 focus:ring-blue-500"/>
    <span>Other</span>
    </label>
    </div>
</div> */}


<div className="mb-4">
  <label className="block text-sm font-medium text-[#a56400] mb-2">
    Gender
  </label>
  <div className="flex items-center gap-6">
    <label className="flex items-center gap-2">
      <input
      onChange={handleChange}
        type="radio"
        name="gender"
        value="Male"
         checked={(editprofile.gender=="Male")}
        className="h-4 w-4 text-[#a56400] focus:ring-blue-500"
        required
      />
      <span className="text-[#a56400]">Male</span>
    </label>

    <label className="flex items-center gap-2">
      <input
      onChange={handleChange}
        type="radio"
        name="gender"
        value="Female"
        checked={(editprofile.gender=="Female")}
        className="h-4 w-4 text-[#a56400] focus:ring-pink-500"
      />
      <span className="text-[#a56400]">Female</span>
    </label>

    <label className="flex items-center gap-2">
      <input
      onChange={handleChange}
        type="radio"
        name="gender"
        value="Other"
         checked={(editprofile.gender=="Other")}
        className="h-4 w-4 text-[#a56400] focus:ring-gray-500"
      />
      <span className="text-[#a56400]">Other</span>
    </label>
  </div>
</div>
<div>
  <label className="text-[#a56400]">Date of Birth</label>
  <div>
    <input name="dob" value={editprofile.dob ? new Date(editprofile.dob).toISOString().split('T')[0] : ""}type="date" onChange={handleChange} required  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-[#a56400] outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-[#a56400] focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
/>
  </div>
</div>



            
            <div>
              <label
               
                className="block text-sm/6 font-medium text-[#a56400]"
              >
                Email address
              </label>
              <div className="mt-2">
                <input
                onChange={handleChange}
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={editprofile.email}
                
                  autoComplete="email"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>



   

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-[#a56400] px-3 py-1.5 text-sm/6 font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Edit
              </button>
            </div>
          </form>

      
       
          
        </div>
      </div>
    </div>
  )
}

export default UserprofileEdit