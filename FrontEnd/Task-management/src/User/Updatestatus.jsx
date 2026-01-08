import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Button, Card } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'

const Updatestatus = () => {
    const [task, settask] = useState({})
    const {id}=useParams()
    useEffect(() => {
        const statusview=async () => {
            try {
                const res=await axios.get(`http://localhost:5000/api/admin/taskid/${id}`)
                settask(res.data)
                console.log(res.data,"task data")
                
            } catch (error) {
                console.log(error,"error while getting task data")
                
            }
            
        }
        statusview()

    }, [id])
    
  return (
           <div  className="min-h-screen flex flex-col  bg-[#f4f2e2] py-10">
       
                
             
                   
                                <div  className='flex justify-center text-[#a56400]'>
             <h1 className='flex item-center'> Tasks</h1>
                    </div>
                    {/* <div className='flext justify-items-end'>
                      <div className='flex items-end mx-5 my-3'>
                                  <Link to={`/addtask/${id}`}>
                                   <button style={{backgroundColor:'#02681dff',color:'#f4f2e2',borderRadius:'8%'}} className='h-10 w-40 '>Add New Task</button>
                        
                                  </Link> 


                      </div>
                    </div> */}
                            {/* <div className='flext justify-items-end'>
                              <div className='flex items-end mx-5 my-3'>
                              <Link to='/adminaddproject'>
                               <button style={{backgroundColor:'#02681dff',color:'#f4f2e2',borderRadius:'8%'}} className='h-10 w-40 '>Add New Project</button>
                    
                              </Link> 
                              </div>
                            </div> */}
              
                   
            
                   
            
                        <div className='flex flex-col items-center gap-6 w-full py-5'>


          {/* {task.length===0?(<p className="text-center text-[#a56400]">No tasks assigned to this user.</p>):(

          )}         */}


            
                <Card style={{ width: '58rem',color:'#f4f2e2' ,backgroundColor:'#a56400' }} className='flex items-center' >
                
                  <Card.Body>
                    
            
                   
                    
                  
              
                    <div className='flex justify-center gap-3 position-relative '>
                      <div className='gap-3'>
                               
                               <label  style={{color:'#f4f2e2',border:'#f4f2e2',width:'15rem'}} className='flex items-center'>{task.task_title}</label>
            
            
            
                      </div>
                         <Link to={`/userprojectdata/${task.project?task.project._id:""}`}>
                                                     
                               <Button  style={{backgroundColor:'#f4f2e2',color:'#a56400',borderBlockColor:'#84a714ff',border:'#f4f2e2',width:'15rem'}} className='flex items-center'>Project:
                                <span className='text-green-900 text-xl text-bold '> {task.project?task.project.projectname:""}</span> </Button>
            
            
            </Link>
                               <div className=' text-[#a56400] '>
                    
                                                     
                        <select name="status" value={task.status}  style={{color:'#a56400'}}  id="" className="blockw-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                       >
                        {/* <option value=""> select status</option> */}
                          <option value="pending">pending</option>
                          <option value="in-process">in-process</option>
                          <option value="completed">Completed</option>
                          <option value="on hold">on Hold</option>
                          <option value="cancelled">cancelled</option>
                          <option value="Failed">Failed</option>
                          
                        </select>
                               
            
            
            
                      </div>
                      <div>
                        <Link to={`/usertaskviewmore/${task._id}`}>
                                                     
                               <Button  style={{backgroundColor:'#2c6914ff',color:'#f4f2e2',borderBlockColor:'#f4f2e2',border:'#f4f2e2',width:'8rem'}} className='flex items-center'>Update</Button>
            
            
            </Link>
                      </div>

            
                 
            
            
                    </div>
                   
                  </Card.Body>
                </Card>
             
              
             
           
            
            </div>
            
                </div>
  )
}

export default Updatestatus