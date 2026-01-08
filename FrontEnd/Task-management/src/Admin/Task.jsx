import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Button, Card } from 'react-bootstrap'
import { Link, useNavigate, useParams } from 'react-router-dom'
import back from '../assets/images/back.png'

const Task = () => {
    
    const [task, settask] = useState([])
 const {id}=useParams()
 const {taskid}=useParams()
 const navigate=useNavigate()
    useEffect(() => {
     
            const taskview=async () => {
              try {
                     const res=await axios.get(`http://localhost:5000/api/admin/projecttask/${id}`)
        settask(res.data.task)
        console.log(res.data.task)
        // console.log(settask)
                
              } catch (error) {
               
        console.log(error,"error while gettionng data")
                
              }
       
   
            }
            taskview()  
    }, [id])

    const handleDelete=(taskid)=>{
      if(!window.confirm("Are you sure to delete this task"))
        return
     

      const taskdelete=async()=>{
        
          
        try {
          const res=await axios.delete(`http://localhost:5000/api/admin/deletetask/${taskid}`)
          console.log(res.data,"task data deletiong")
          
          navigate(`/admintask/${task.project._id}`)
          
        } catch (error) {
          console.log(error,"error while deleting")
          
        }
      }
      taskdelete()
    }
    // console.log('admin id=',task.assign_from)
    const adminIds = [...new Set(task.map(t => t.assign_from))];
    console.log('all admin ids =', adminIds);
  return (
    <div  className="min-h-screen flex flex-col  bg-[#f4f2e2] py-10">
               <div className='fixed justify-center'>
                               <div className='fixed items-center'>
                                 <a href={`/admintaskview/${adminIds}`} style={{color:'#a56400'}}><img src={back} alt=""/>Back</a>
                             
                               </div>
                             </div>
                
             
                   
                                <div  className='flex justify-center text-[#a56400]'>
             <h1 className='flex item-center'> Tasks</h1>
                    </div>
                    <div className='flext justify-items-end'>
                      <div className='flex items-end mx-5 my-3'>
                                  <Link to={`/addtask/${id}`}>
                                   <button style={{backgroundColor:'#02681dff',color:'#f4f2e2',borderRadius:'8%'}} className='h-10 w-40 '>Add New Task</button>
                        
                                  </Link> 


                      </div>
                    </div>
                            {/* <div className='flext justify-items-end'>
                              <div className='flex items-end mx-5 my-3'>
                              <Link to='/adminaddproject'>
                               <button style={{backgroundColor:'#02681dff',color:'#f4f2e2',borderRadius:'8%'}} className='h-10 w-40 '>Add New Project</button>
                    
                              </Link> 
                              </div>
                            </div> */}
              
                   
            
                   
            
                        <div className='flex flex-col items-center gap-6 w-full py-5'>
                  
     {task.length===0?
     <p className="text-center text-[#a56400]">No tasks assigned to this user for this project.</p>:(      
        task.map((data,index)=>(

            
                <Card style={{ width: '58rem',color:'#f4f2e2' ,backgroundColor:'#a56400' }} className='flex items-cnter' key={index} >
                
                  <Card.Body>
                    
            
                   
                    
                  
              
                    <div className='flex justify-center gap-3 position-relative '>
                      <div className='gap-3'>
                               
                               <lab  style={{color:'#f4f2e2',border:'#f4f2e2',width:'18rem'}} className='flex items-center'>{data.task_title}</lab>
            
            
            
                      </div>
                      <div>
                        <Link to={`/tasksee/${data._id}`}>
                                                     
                               <Button  style={{backgroundColor:'#f4f2e2',color:'#a56400',borderBlockColor:'#f4f2e2',border:'#f4f2e2',width:'8rem'}} className='flex items-center'>see More</Button>
            
            
            </Link>
                      </div>
                                            {/* <div className='gap-3'>
                               
                               <lab  style={{color:'#f4f2e2',border:'#f4f2e2',width:'10rem',backgroundColor:'#367e1eff'}} className='flex items-center'>status: {data.status}</lab>
            
            
            

                      </div> */}
                                                 <div>
                       
                                                     
                               <Button   style={{backgroundColor:'#f4f2e2',color:'#a56400',borderBlockColor:'#7e1e24ff',border:'#7e1e24ff',width:'10rem'}} className='flex items-center'>Status:
                                <span style={{color:'#077214ff'}}><b>{data.status}</b></span></Button>
            
            
          
                      </div>
                                            <div>
                       
                                                     
                               <Button onClick={()=>{handleDelete(data._id)}}  style={{backgroundColor:'#7e1e24ff',color:'#f4f2e2',borderBlockColor:'#7e1e24ff',border:'#7e1e24ff',width:'5rem'}} className='flex items-center'>Delete</Button>
            
            
          
                      </div>
               
            
                 
            
            
                    </div>
                   
                  </Card.Body>
                </Card>
             
              
                  ))
                  )} 
           
            
            </div>
            
                </div>
                
             
   
  )
}

export default Task