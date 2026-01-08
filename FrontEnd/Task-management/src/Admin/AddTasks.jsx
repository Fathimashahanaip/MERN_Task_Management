import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import back from '../assets/images/back.png'

const AddTasks = () => {

  const [task, settask] = useState({task_title:"",task_assign_date:"",duedate:"",status:"",assigned_to:"",assign_from:"",priority:"",projectId:""})
     
  const [user, setuser] = useState([])
 const navigate=useNavigate()
  const handleChange=(e)=>{
        settask({...task,[e.target.name]:e.target.value})
        
    }
   
    const {id}=useParams()
        useEffect(() => {
        const viewPro=async () => {
            try {
                const res=await axios.get(`http://localhost:5000/api/admin/projectid/${id}`)
                settask((prev)=>({
                  ...prev,
                   projectname: res.data.projectname || "",
        assign_from: res.data.admin?._id || "",
                assign_from_name: res.data.admin 
          ? `${res.data.admin.firstname} ${res.data.admin.lastname}` 
          : "",
        projectId:res.data._id
                }
                ))
                // setEditproject(res.data)
                console.log(res.data,"data for editing")
                console.log(res.data.admin.firstname)
            } catch (error) {
                console.log(error,"error while getting project data")
                
            }
            
        }
        viewPro()
    
    }, [id])
     useEffect(() => {
      const username=async () => {
        try {
                        
            const res=await axios.get(`http://localhost:5000/api/user/alluser/${task.assign_from}`)
            console.log("admin id=",task.assign_from)
            // console.log("successfully get users details")
            // console.log(res.data)
            // setuser((prev)=>({
            //   ...prev,
            //   userid:res.data?._id
        // }))
        setuser(res.data)
        } catch (error) {
          console.log(error,"error while gtting users")
          
        }
        
      }
      username()
   
     }, [task.assign_from])
     

    const handleSubmit=(e)=>{
      e.preventDefault()
      const taskadd=async () => {
        try {
          const res =await axios.post('http://localhost:5000/api/admin/addtask',task)
          console.log("submitting data",task)
          console.log(res.data,"new task is added")

          navigate(`/admintask/${task.projectId}`)
          
        } catch (error) {
          console.log(error,"error while adding new task")

          
        }
        
      }
      taskadd()


    }
    console.log("project id=",task.projectId)
    

  return (
    <div>
                     <div className='fixed justify-center'>
                                     <div className='fixed items-center'>
                                       <a href={`/admintask/${task.projectId}`} style={{color:'#a56400'}}><img src={back} alt=""/>Back</a>
                                   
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
                  Add New Task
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
                         Task title : 
                      </label>
                      <div className="mt-2">
                        <input
                        onChange={handleChange}
                          id="cname"
                          name="task_title"
                          type="text"
                          required
                          value={task.task_title}
                          autoComplete="cname"
                          className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                        />
                      </div>
                    </div>
        
           
                    
                    <div>
                      <label
                        htmlFor="task_assign_date"
                        className="block text-sm/6 font-medium text-[#a56400]"
                      >
                      Assighned Date : 
                      </label>
                      <div className="mt-2">
                        <input
                        onChange={handleChange}
                          id="task_assign_date"
                          name="task_assign_date"
                          type="date"
                          required
                          value={task.task_assign_date}
                          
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
                          value={task.duedate}
                         
                          className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-[#a56400] outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                        />
                      </div>
                    </div>
                            <div>
                      <label
                        htmlFor="cname"
                        className="block text-sm/6 font-medium text-[#a56400]"
                      >
                    Assign From:
                      </label>
                      <div className="mt-2">
                        <input
                        onChange={handleChange}
                          id="cname"
                          name="assign_from"
                          type="text"
                          required
                          readOnly
                          value={task.assign_from_name}
                          autoComplete="cname"
                          className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                        />
                      </div>
                    </div>



                   
                                        <div>
                      <label
                        htmlFor="cname"
                        className="block text-sm/6 font-medium text-[#a56400]"
                      >
                         Assigned To : 
                      </label>
                      <div className="mt-2">
                        {/* <input
                        onChange={handleChange}
                          id="cname"
                          name="assigned_to"
                          type="text"
                          required
                          autoComplete="cname"
                          className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                        /> */}
                        <select onChange={handleChange}  value={task.assigned_to}                          name="assigned_to"
 className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
>
                    
  <option value="">---select---</option>
  {user.map((data,index)=>(
                          <option key={index} value={data._id}>{data.firstname} {data.lastname}</option>
                           ))}
                        </select>
                      </div>
                    </div>
                    
                                        <div>
                      <label
                        htmlFor="cname"
                        className="block text-sm/6 font-medium text-[#a56400]"
                      >
                        Status : 
                      </label>
                      <div className="mt-2">
                        {/* <input
                        onChange={handleChange}
                          id="cname"
                          name="status"
                          type="text"
                          required
                          autoComplete="cname"
                          className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                        /> */}
                        <select name="status" value={task.status} onChange={handleChange} id="" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                       >
                        <option value=""> select status</option>
                          <option value="pending">pending</option>
                          <option value="in-process">in-process</option>
                          <option value="completed">Completed</option>
                          <option value="on hold">on Hold</option>
                          <option value="cancelled">cancelled</option>
                          <option value="Failed">Failed</option>
                          
                        </select>
                      </div>
                    </div>

                                                   <div>
                      <label
                        htmlFor="cname"
                        className="block text-sm/6 font-medium text-[#a56400]"
                      >
                         Priority : 
                      </label>
                      <div className="mt-2">
                        {/* <input
                        onChange={handleChange}
                          id="cname"
                          name="priority"
                          type="text"
                          required
                          autoComplete="cname"
                          className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                        /> */}
                                                <select name="priority" onChange={handleChange} value={task.priority} id="" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                       >
                        <option value=""> select Priority</option>
                          <option value="High">High</option>
                          <option value="Normal">Normal</option>
                          <option value="Minor">Minor</option>
                         
                          
                        </select>
                        
                      </div>
                    </div>
                                                            <div>
                      <label
                        htmlFor="cname"
                        className="block text-sm/6 font-medium text-[#a56400]"
                      >
                         Project : 
                      </label>
                      <div className="mt-2">
                        <input
                        
                          id="cname"
                          name="projectId"
                          type="text"
                          required
                          readOnly
                          value={task.projectname||""}
                          autoComplete="cname"
                          className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                        />
                      </div>
                    </div>
                    {/* <div>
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
                    </div> */}
               {/* <div>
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
                    </div> */}
                    
        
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
                       Add Task
                      </button>
                    </div>
                  </form>
        
               
                </div>
              </div>
    </div>
  )
}

export default AddTasks