import { TextField } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import back from '../assets/images/back.png'

const Editproject = () => {
    const [project, setproject] = useState({})
    const [Editproject, setEditproject] = useState({})
    const {id}=useParams()
    const navigate=useNavigate()

    useEffect(() => {
        const viewp=async () => {
            try {
                const res=await axios.get(`http://localhost:5000/api/admin/projectid/${id}`)
                setproject(res.data)
                setEditproject(res.data)
                console.log(res.data,"data for editing")
            } catch (error) {
                console.log(error,"error while getting project data")
                
            }
            
        }
        viewp()
    
    }, [id])
    const handleChange=(e)=>{
        setEditproject({...Editproject,[e.target.name]:e.target.value})

    }
    const handleTechchange=(e)=>{
        const {value,checked}=e.target

        if(checked){
            setEditproject({...Editproject,technologies:[...Editproject.technologies || [],value],})
        }
        else{
            setEditproject({...Editproject,technologies:Editproject.technologies.filter((t)=>t!=value),})
        }

    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        const updateproject=async () => {
            try {
                const res=await axios.put(`http://localhost:5000/api/admin/updateproject/${id}`,Editproject)
                console.log(res.data,"updating project data")
                // console.log("id of admin is",Editproject.admin._id)
                navigate(`/adminprojects/${Editproject.admin._id}`)
                
                
            } catch (error) {
                console.log(error,"error while editing")
                
            }
            
        }
        updateproject()

    }
    
  return (
    <div>
              <div className='fixed justify-content'>
                               <div className='fixed items-center'>
                                 <a href={`/adminprojects/${project.admin?project.admin._id:""}`} style={{color:'#a56400'}}><img src={back} alt=""/>Back</a>
                             
                               </div>
                             </div>
              <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8 bg-[#f4f2e2]">
                <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                  
                  {/* <img
                    alt="Your Company"
                    src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
                    className="mx-auto h-10 w-auto"
                  /> */}
                  <h2 className="mt-5 text-center text-2xl/9 font-bold tracking-tight text-[#a56400]">
                  Edit Project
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
                          value={Editproject.projectname}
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
                          value={Editproject.assigning_date ? Editproject.assigning_date.split('T')[0] : ''}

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
                        value={Editproject.duedate ? Editproject.duedate.split('T')[0] : ''}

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
                          value={Editproject.discription}
                          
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
                            <input type='checkbox' value='HTML'onChange={handleTechchange} checked={Editproject.technologies?.includes('HTML')}/> HTML
                        </label>
                                        <label>
                            <input type='checkbox' value='CSS'onChange={handleTechchange} checked={Editproject.technologies?.includes('CSS')}/>CSS
                        </label>
                                        <label>
                            <input type='checkbox' value='JavaScript'onChange={handleTechchange} checked={Editproject.technologies?.includes('JavaScript')}/> JavaScript
                        </label>
                        <label>
                            <input type='checkbox' value='React' onChange={handleTechchange}checked={Editproject.technologies?.includes('React')}/> React
                        </label>
                        <label>
                            <input type='checkbox' value='MongoDB'onChange={handleTechchange} checked={Editproject.technologies?.includes('MongoDB')}/> MongoDB
                        </label>
                                        <label>
                            <input type='checkbox' value='Express'onChange={handleTechchange} checked={Editproject.technologies?.includes('Express')}/> Express
                        </label>
                                        <label>
                            <input type='checkbox' value='Node.js'onChange={handleTechchange} checked={Editproject.technologies?.includes('Node.js')}/> Nodde.js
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
                       Edit Project
                      </button>
                    </div>
                  </form>
        
               
                </div>
              </div>
                                
    </div>
  )
}

export default Editproject