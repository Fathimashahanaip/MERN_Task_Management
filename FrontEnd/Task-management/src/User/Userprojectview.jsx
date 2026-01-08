import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Button, Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const Userprojectview = () => {
    const [projects, setprojects] = useState([])
    useEffect(() => {
     const project=async () => {
        try {
            const res=await axios.get('http://localhost:5000/api/admin/allproject')
            setprojects(res.data.project)
            console.log(res.data.project,"the peojects are")
            
        } catch (error) {
            console.log(error,"error while getting data")
            
        }
        
     }
     project()
    }, [])
    const userId=localStorage.getItem('userid')
    
  return (
    
    <div>
        <div>
                    <div  className='flex justify-center text-[#a56400]'>
 <h1 className='flex item-center'>Projects List</h1>
        </div>

       

        </div>

            <div className='d-flex flex-wrap justify-content-start gap-5 my-10'>
      

      
  {    
projects.map((data,index)=>(


    <Card style={{ width: '18rem',backgroundColor:'#a56400',color:'#f4f2e2' }} key={data._id||index}>
      <Card.Img variant="top" src="holder.js/100px180" />
      <Card.Body>
        <Card.Title>Project Name : {data.projectname}</Card.Title>
        <Card.Text>Assigned-Date : {new Date(data.assigning_date).toLocaleDateString('eng-GB').replace(/\//g,'-')}

         
        </Card.Text>
                <Card.Text>Due-Date : {new Date(data.duedate).toLocaleDateString('eng-GB').replace(/\//g,'-')}
        </Card.Text>
                <Card.Text>Description : {data.discription}
        </Card.Text>
                <Card.Text>Technologies : {data.technologies && data.technologies.join(", ")}
        </Card.Text>
        <div className='flex justify-center gap-3 position-relative '>
          <div className='gap-3'>
                      <Link to={`/userprojectdata/${data._id}`}>
                   <Button  style={{backgroundColor:'#f4f2e2',color:'#a56400',borderBlockColor:'#f4f2e2',border:'#f4f2e2'}} className='flex items-center'>see more</Button>

          </Link>

          </div>

          <div>
            <Link to={`/userprojectviewtask/${data._id}`} >
                 
                   <Button  style={{backgroundColor:'#1c5513ff',color:'#f4f2e2',borderBlockColor:'#1c5513ff',border:'#1c5513ff'}} className='flex items-center'>Tasks</Button>
</Link>
         
          </div>


        </div>
      </Card.Body>
    </Card>
 
  

  ))
}

</div>

    </div>
 
  )
}

export default Userprojectview