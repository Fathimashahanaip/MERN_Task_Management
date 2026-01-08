import { IdentificationIcon } from '@heroicons/react/24/outline'
import { TextField } from '@mui/material'
import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import back from '../assets/images/back.png'




// const adminid=localStorage.getItem('adminid')

const AddnewProjects = () => {
  const {id}=useParams()
  

    const [project, setproject] = useState({
        projectname: "",
  assigning_date: "",
  duedate: "",
  discription: "",  
  technologies: [],
  // admin:""
 
    })


      const handleChange=(e)=>{
        setproject({...project,[e.target.name]:e.target.value})
        

    }
    const navigate=useNavigate()
    const handleSubmit=(e)=>{
        e.preventDefault()
        const addproject=async(id)=>{
            try {
                 console.log(project,"the data of new")
           const res=await axios.post(`http://localhost:5000/api/admin/addproject/${id}`,project)
            // setproject(res.data)
            console.log('added new data',res.data)
         
            navigate(`/adminprojects/${id}`)

                
            } catch (error) {
                console.log(error,"error while adding  new data")
                console.error(error)
                
            }
           

        }
         addproject(id)

    }

    const handleTechchange=(e)=>{
      const {checked,value}=e.target


      if(checked){
        setproject({...project,technologies:[...project.technologies,value],})
      }
      else{
        setproject({...project,technologies:project.technologies.filter((t)=>t!=value),})
      }
    }
  
console.log("admin id=",id)
  return (
    <div>
              <div className='fixed justify-center'>
                               <div className='fixed items-center'>
                                 <a href={`/adminprojects/${id}`} style={{color:'#a56400'}}><img src={back} alt=""/>Back</a>
                             
                               </div>
                             </div>
         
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
          Add New Project
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form action="#" method="POST" className="space-y-6" onSubmit={handleSubmit}>
            {/* <Grid container columnSpacing={1}>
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
                onChange={handleChange}
                  id="fname"
                  name="firstname"
                  type="text"
                  required
                  autoComplete="fname"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>
            </Grid> */}
            {/* <Grid size={6}>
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
                  name="lastname"
                  type="text"
                  required
                  autoComplete="lname"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>
            </Grid>
            </Grid> */}






            <div>
              <label
                htmlFor="cname"
                className="block text-sm/6 font-medium text-[#a56400]"
              >
                Project Name : 
              </label>
              <div className="mt-2">
                <input
                onChange={handleChange}
                  id="cname"
                  name="projectname"
                  type="text"
                  required
                  autoComplete="cname"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>

   
            
            <div>
              <label
                htmlFor="assigned-date"
                className="block text-sm/6 font-medium text-[#a56400]"
              >
              Assighned Date : 
              </label>
              <div className="mt-2">
                <input
                onChange={handleChange}
                  id="assigning_date"
                  name="assigning_date"
                  type="date"
                  required
                  
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-[#a56400] outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>


                        <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="due_date"
                  className="block text-sm/6 font-medium text-[#a56400]"
                >
                 Due Date : 
                </label>
            
              </div>
              <div className="mt-2">
                <input
                
                onChange={handleChange}
                  id="duedate"
                  name="duedate"
                  type="date"
                  required
                 
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-[#a56400] outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="description"
                className="block text-sm/6 font-medium text-[#a56400]"
              >
              Description : 
              </label>
              <div className="mt-2">
                <TextField
                onChange={handleChange}
                  id="discription"
                  name="discription"
                  type="textfield"
                  required
                  
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>
       <div>
              <label
                htmlFor="assigned-date"
                className="block text-sm/6 font-medium text-[#a56400]"
                name='technologies'
              >
              Technologies : 
              </label>
           
              <div className='text-[#a56400]'>
                                <label>
                    <input type='checkbox' value='HTML'onChange={handleTechchange}/> HTML
                </label>
                                <label>
                    <input type='checkbox' value='CSS'onChange={handleTechchange}/>CSS
                </label>
                                <label>
                    <input type='checkbox' value='JavaScript'onChange={handleTechchange}/> JavaScript
                </label>
                <label>
                    <input type='checkbox' value='React' onChange={handleTechchange}/> React
                </label>
                <label>
                    <input type='checkbox' value='MongoDB'onChange={handleTechchange}/> MongoDB
                </label>
                                <label>
                    <input type='checkbox' value='Express'onChange={handleTechchange}/> Express
                </label>
                                <label>
                    <input type='checkbox' value='Node.js'onChange={handleTechchange}/> Nodde.js
                </label>
              </div>
            </div>
            

{/* 
                         <div>
              <label
                htmlFor="technologies"
                className="block text-sm/6 font-medium text-[#a56400]"
              >
              Technologies : 
              </label>
              <div className="mt-2">
                <TextField
                onChange={handleChange}
                  id="technologies"
                  name="technologies"
                  type="textfield"
                  required
                  
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>
 */}






            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-[#a56400] px-3 py-1.5 text-sm/6 font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
               Add Project
              </button>
            </div>
          </form>

       
        </div>
      </div>
  
    </div>
  )
}

export default AddnewProjects