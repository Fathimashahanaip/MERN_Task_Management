import { data } from 'autoprefixer'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Button, Card } from 'react-bootstrap'
import { Link, useNavigate, useParams } from 'react-router-dom'
import back from '../assets/images/back.png'

const Taskview = () => {
    const [projects, setprojects] = useState([])
    const {id}=useParams()
    const navigate=useNavigate()

    useEffect(() => {
        const projectsdata=async () => {
                   try {
            const res=await axios.get(`http://localhost:5000/api/admin/adminproject/${id}`)
            console.log(res.data.project,"project data ")
            setprojects(res.data.project)
            
        } catch (error) {
            console.log(error,"error while getting projectdata")
        }
            
        }
 projectsdata()


   
    }, [id])

    const handleDelete=async(id)=>{
   
              try {
          const res=await axios.delete(`http://localhost:5000/api/admin/deleteproject/${id}`)
          console.log(res.data,"successfully deleted data")
          alert("Are you sure to Delete this Project")

          navigate('/adminprojects')
          
        } catch (error) {
          console.log(error,"error while deletinng")
          
        }
      
  
    
    }
    
  return (


    <div>
          <div className='fixed justify-center'>
  <div className='fixed items-center'>
    <a href={`/adminav/${id}`} style={{color:'#a56400'}}><img src={back} alt=""/>Back</a>

  </div>
</div>
        <div>
                    <div  className='flex justify-center text-[#a56400]'>
 <h1 className='flex item-center'>Projects List And Tasks</h1>
        </div>
        {/* <div className='flext justify-items-end'>
          <div className='flex items-end mx-5 my-3'>
          <Link to='/adminaddproject'>
           <button style={{backgroundColor:'#02681dff',color:'#f4f2e2',borderRadius:'8%'}} className='h-10 w-40 '>Add New Project</button>

          </Link> 
          </div>
        </div>
        */}

        </div>

            <div className='d-flex flex-wrap justify-content-start gap-5 my-10 m-10'>
      
{projects.length===0?<p className="text-center items-center text-[#a56400]">No tasks assigned to this user for this project.</p>:(


      
   
projects.map((data,index)=>(


    <Card style={{ width: '18rem',backgroundColor:'#a56400',color:'#f4f2e2' }} key={data._id||index}>
      <Card.Img variant="top" src="holder.js/100px180" />
      <Card.Body>
        <Card.Title>Project Name : {data.projectname}</Card.Title>

                <Card.Text>Description : {data.discription}
        </Card.Text>
  
        <div className='flex justify-center gap-3 position-relative '>
          <div className='gap-3'>
                      <Link to={`/admintask/${data._id}`}>
                   <Button  style={{backgroundColor:'#f4f2e2',color:'#a56400',borderBlockColor:'#f4f2e2',border:'#f4f2e2'}} className='flex items-center'>Tasks</Button>

          </Link>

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

export default Taskview