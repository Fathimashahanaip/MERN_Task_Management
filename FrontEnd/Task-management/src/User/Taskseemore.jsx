import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import back from '../assets/images/back.png'

const Taskseemore = () => {
    const [task, settask] = useState({})
    const {id}=useParams()
    useEffect(() => {
        const tasksee=async () => {
            try {
                const res=await axios.get(`http://localhost:5000/api/admin/taskid/${id}`)
                settask(res.data)
                console.log(res.data,"the task data")
                
            } catch (error) {
                
            }
            
        }
        tasksee()

    }, [id])
    console.log("user id=",task.assigned_to?task.assigned_to._id:"")

  return (
    <div>
      
       <div className='fixed justify-center'>
        <div className='fixed items-center'>
          <a href={`/userviewtask/${task.assigned_to?task.assigned_to._id:""}`} style={{color:'#a56400'}}><img src={back} alt=""/>Back</a>
      
        </div>
      </div>

            <div className='mb-3 flex justify-center'>
        {/* {         profile.map((data)=>{ */}
         
             
        
        
        
              <div className="max-w-lg rounded overflow-hidden shadow-lg items-center w-full">
        
          <div className="px-6 py-4 items-center">
            
         
         <div className='flex items-center justify-center ' >
                <h1 className="text-base/7 text:xl font-bold text-[#a56400] mb-15 font-bold text-xl mb-2 pb-3 mb-3">Tasks</h1>
                {/* <p className="mt-1 max-w-2xl text-sm/6 text-gray-500">Personal details and application.</p> */}
              </div>
              <div className='flex '>
                {/* <div className='flex-cols'>
                <h2 className=' text-[#a56400]'>Hello </h2>
        
                </div> */}
                {/* <div>
                <h1 className='pl-4 font-bold text-[#a56400] text-2xl flex items-center justify-center'>" {profile.firstname+ " "+profile.lastname}"</h1>
        
        
                </div> */}
              </div>
              
              <div className="mt-2 border-t border-gray-100">
                <dl className="divide-y divide-gray-100">
                  <div className="px-4 py-3 sm:grid sm:grid-cols-3 sm:gap-2 sm:px-0">
                    <dt className="text-sm/6 font-medium text-[#a56400] ">Task title</dt>
                    <dd className="mt-1 text-sm/6 text-[#a56400] sm:col-span-2 sm:mt-0">{task.task_title}</dd>
                  </div>
                  <div className="px-4 py-3 sm:grid sm:grid-cols-3 sm:gap-2 sm:px-0">
                    <dt className="text-sm/6 font-medium text-[#a56400]">task_assign_date</dt>
                    <dd className="mt-1 text-sm/6 text-[#a56400] sm:col-span-2 sm:mt-0">{new Date(task.task_assign_date).toLocaleDateString('eng-GB').replace(/\//g, '-')}</dd>
                  </div>
                  <div className="px-4 py-3 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                    <dt className="text-sm/6 font-medium text-[#a56400]">duedate</dt>
                    <dd className="mt-1 text-sm/6 text-[#a56400] sm:col-span-2 sm:mt-0">{new Date(task.duedate).toLocaleDateString('eng-GB').replace(/\//g,'-')}</dd>
                  </div>
                            <div className="px-4 py-3 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                    <dt className="text-sm/6 font-medium text-[#a56400]">assign_from</dt>
                    <dd className="mt-1 text-sm/6 text-[#a56400] sm:col-span-2 sm:mt-0">
          {task.assign_from ? task.assign_from.firstname+" "+task.assign_from.lastname :"" }
        </dd>
                  </div>
                        <div className="px-4 py-3 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                    <dt className="text-sm/6 font-medium text-[#a56400]">assigned_to</dt>
                    <dd className="mt-1 text-sm/6 text-[#a56400] sm:col-span-2 sm:mt-0">{task.assigned_to ?task.assigned_to.firstname+" "+task.assigned_to.lastname :""}</dd>
                  </div>
                            <div className="px-4 py-3 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                    <dt className="text-sm/6 font-medium text-[#a56400]">status</dt>
                    <dd className="mt-1 text-sm/6 text-[#a56400] sm:col-span-2 sm:mt-0">{task.status}</dd>
                  </div>
                            <div className="px-4 py-3 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                    <dt className="text-sm/6 font-medium text-[#a56400]"> priority</dt>
                    <dd className="mt-1 text-sm/6 text-[#a56400] sm:col-span-2 sm:mt-0">{task.priority}</dd>
                  </div>
                                <div className="px-4 py-3 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                    <dt className="text-sm/6 font-medium text-[#a56400]">project</dt>
                    <dd className="mt-1 text-sm/6 text-[#a56400] sm:col-span-2 sm:mt-0">{task.project?task.project.projectname:""}</dd>
                  </div>
                              <div>
                                 {/* <Link to={`/adminprofileedit/:${profile.id}`}> 
                                  <button
                        type="submit"
                        
                        className="flex w-full justify-center rounded-md bg-[#a56400] px-3 py-1.5 text-sm/6 font-semibold text-white shadow-sm hover:bg-gray-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                      >
                       Edit
                      </button>
                      </Link>  */}
                      {/* <Link  to={`/edittask/${task._id}`} className="flex w-full justify-center rounded-md bg-[#a56400] px-3 py-1.5 text-sm/6 font-semibold text-white shadow-sm hover:bg-gray-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                      Edit
                       </Link> */}
                     
                   
                    </div>
                  </dl>
              </div>
        
        
          </div>
        
        </div>
        
                   
            {/* })
          }
                */}
            </div>


    </div>
  )
}

export default Taskseemore