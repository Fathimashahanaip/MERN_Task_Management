import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Button, Card } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'

const UserviewprojectTask = () => {
    const [task, settask] = useState([])
    const {id}=useParams()
    useEffect(() => {
        const taskview=async () => {
            try {
                const res=await axios.get(`http://localhost:5000/api/admin/projecttask/${id}`)
                if(!res){
                    console.log("no tasks found for this user")
                }
                console.log(res.data.task,"user task data")
                settask(res.data.task)
                
            } catch (error) {
                console.log(error,"error while getting task data")
                console.error(error)
                
            }
            
        }
        taskview()
  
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
          {task.length===0 ? 
          
            <p className="text-center text-[#a56400]">No tasks assigned to this user for this project.</p>
            :(
                 task.map((data,index)=>(
           
            
       

            
                <Card style={{ width: '58rem',color:'#f4f2e2' ,backgroundColor:'#a56400' }} className='flex items-center' key={index} >
                
                  <Card.Body>
                    
            
                   
                    
                  
              
                    <div className='flex justify-center gap-3 position-relative '>
                      <div className='gap-3'>
                               
                               <label  style={{color:'#f4f2e2',border:'#f4f2e2',width:'20rem'}} className='flex items-center'>{data.task_title}</label>
            
            
            
                      </div>
                         {/* <Link to={`/userprojectdata/${data.project?data.project._id:""}`}>
                                                     
                               <Button  style={{backgroundColor:'#f4f2e2',color:'#a56400',borderBlockColor:'#84a714ff',border:'#f4f2e2',width:'15rem'}} className='flex items-center'>Project:
                                <span className='text-green-900 text-xl text-bold '> {data.project?data.project.projectname:""}</span> </Button>
            
            
            </Link> */}
                      <div>
                        <Link to={`/usertaskviewmore/${data._id}`}>
                                                     
                               <Button  style={{backgroundColor:'#f4f2e2',color:'#a56400',borderBlockColor:'#f4f2e2',border:'#f4f2e2',width:'8rem'}} className='flex items-center'>see More</Button>
            
            
            </Link>
                      </div>
                                            {/* <div>
                       
                                                     
                               <Button  style={{backgroundColor:'#677e1cff',color:'#f4f2e2',borderBlockColor:'#7e1e24ff',border:'#7e1e24ff',width:'8rem'}} className='flex items-center'>Update status</Button>
            
            
          
                      </div> */}
            
                 
            
            
                    </div>
                   
                  </Card.Body>
                </Card>
             
              
                  ))
                   )
          }
           
            
            </div>
            
                </div>
                
  )
}

export default UserviewprojectTask