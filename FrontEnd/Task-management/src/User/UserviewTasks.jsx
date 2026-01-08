import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Button, Card } from 'react-bootstrap'
import { Link, useNavigate, useParams } from 'react-router-dom'
import back from '../assets/images/back.png'

const UserviewTasks = () => {
    const [task, settask] = useState([])
    const [edittask, setedittask] = useState([])
    const navigate=useNavigate()
    
    const {id}=useParams()
    useEffect(() => {
        const taskview=async () => {
            try {
                const res=await axios.get(`http://localhost:5000/api/user/usertask/${id}`)
                if(!res){
                    console.log("no tasks found for this user")
                }
                console.log(res.data,"user task data")
                console.log(res.data.task,"user")
                
       
        setedittask(res.data)
  
   console.log(typeof edittask, edittask)

                
            } catch (error) {
                console.log(error,"error while getting task data")
                console.error(error)
                
            }
            
        }
        taskview()
  
    }, [id])
 



    const handleChange = (e, index) => {
  const { name, value } = e.target

  const updatedTasks = [...edittask]          
  updatedTasks[index] = {                     
    ...updatedTasks[index],
    [name]: value
  }

  setedittask(updatedTasks)
}
    const handleSubmit=(id,index)=>{
  
      const updatestatus=async () => {
        
        try {
           const taskToUpdate = { status: edittask[index].status };
          // const taskToUpdate = edittask.find(t => t._id === id)
          alert("Are you sure to update status")
          const res=await axios.put(`http://localhost:5000/api/user/userupdatestatus/${id}`,taskToUpdate)
          console.log(res.data,"data to b edited")
          
          navigate(`/userviewtask/${res.data.task.assigned_to._id}`)
          

          
        } catch (error) {
          console.log(error,"errror while updating status")
          
        }
      }
      updatestatus()
    }
    console.log("user id is=",edittask)
    
  return (
    <div>
                <div className='fixed justify-center'>
        <div className='fixed items-center'>
          <a href={`/usernav/${id}`} style={{color:'#a56400'}}><img src={back} alt=""/>Back</a>
      
        </div>
      </div>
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
              
                   
            
                   <form>
            
                        <div className='flex flex-col items-center gap-6 w-full py-5'>


          {/* {task.length===0?(<p className="text-center text-[#a56400]">No tasks assigned to this user.</p>):(

          )}         */}
          { edittask.length===0  ?
          <p className="text-center text-[#a56400]">No tasks assigned to this user for this project.</p>:(
             edittask.map((data,index)=>(

        
            
       

            
                <Card style={{ width: '68rem',color:'#f4f2e2' ,backgroundColor:'#a56400' }} className='flex items-center' key={index} >
                
                  <Card.Body>
                    
            
                   
                    
                  
              
                    <div className='flex justify-center gap-3 position-relative '>
                      <div className='gap-3'>
                               
                               <label  style={{color:'#f4f2e2',border:'#f4f2e2',width:'20rem'}} className='flex items-center'>{data.task_title}</label>
            
            
            
                      </div>
                         <Link to={`/userprojectdata/${data.project?data.project._id:""}`}>
                                                     
                               <Button  style={{backgroundColor:'#f4f2e2',color:'#a56400',borderBlockColor:'#84a714ff',border:'#f4f2e2',width:'15rem'}} className='flex items-center'>Project:
                                <span className='text-green-900 text-xl text-bold '> {data.project?data.project.projectname:""}</span> </Button>
            
            
            </Link>
                      <div>
                        <Link to={`/usertaskviewmore/${data._id}`}>
                                                     
                               <Button  style={{backgroundColor:'#f4f2e2',color:'#a56400',borderBlockColor:'#f4f2e2',border:'#f4f2e2',width:'8rem'}} className='flex items-center'>see More</Button>
            
            
            </Link>
                      </div>
                                                     <div className=' text-[#a56400] '>
                    
                                                     
                        <select name="status" value={data.status} onChange={(e) => handleChange(e, index)} style={{color:'#a56400'}}  id="" className="blockw-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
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
                                                     
                               <Button  onClick={() => handleSubmit(data._id,index)} style={{backgroundColor:'#677e1cff',color:'#f4f2e2',borderBlockColor:'#7e1e24ff',border:'#7e1e24ff',width:'8rem'}} className='flex items-center'>Update status</Button>
          
          
                      </div>
            
                 
            
            
                    </div>
                   
                  </Card.Body>
                </Card>
             
              
                  ))
                    )}
           
            
            </div>
            </form>
            
                </div>
                </div>
                
  )
}

export default UserviewTasks