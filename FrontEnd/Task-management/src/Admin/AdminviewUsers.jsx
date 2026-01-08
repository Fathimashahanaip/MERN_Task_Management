import React, { useEffect, useState } from 'react'
import { Button } from '@mui/material'
import axios from 'axios'
import { Link, useNavigate, useParams } from 'react-router-dom'
import back from '../assets/images/back.png'

const AdminviewUsers = () => {


    const [user, setuser] = useState([])
    const userid=localStorage.getItem("userid")
    const {id}=useParams()

    useEffect(() => {
        const ussers=async () => {
            
                 try {
              
            const res=await axios.get(`http://localhost:5000/api/user/alluser/${id}`)
            console.log("successfully get users details")
            console.log(res.data)
            setuser(res.data)
            
        
            
        } catch (error) {
            console.log(error,"error while loading users list")

            
        }
        }
        ussers()
   

  
    
    },[]);

    const navigate=useNavigate()
    const handleClick=async(e,userid)=>{
        e.preventDefault()
        try {
            
            const res=await axios.delete(`http://localhost:5000/api/user/userdelete/${userid}`)
        console.log("Deleted user successfully",res.data)
        alert("User deleted successfully!");
        navigate('/adminviewusers')
        } catch (error) {
            console.log(error,"error while deleting")
            
        }
        

    }
   
  return (
    <div>
            <div className='fixed justify-center'>
  <div className='fixed items-center'>
    <a href={`/adminav/${id}`} style={{color:'#a56400'}}><img src={back} alt=""/>Back</a>

  </div>
</div>
<div className='flex justify-center '>
    <div className='flex items-center text-[#a56400]'>
        <h1>Users List</h1>
    </div>
</div>
<div className='flex justify-end'>
    <div className='flex items-end mx-3'>
        <Link to={`/userreg/${id}`}> <Button type='submit' sx={{backgroundColor:"#2e5a12ff",color:"#f4f2e2"}}>Add New User</Button></Link>
        
    </div>
</div>



<div className="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase dark:text-gray-400">
            <tr>
                <th scope="col" className="px-6 py-3 bg-gray-50 dark:bg-gray-800">
                     full Name
                </th>
                <th scope="col" className="px-6 py-3">
                    Gender
                </th>
                                <th scope="col" className="px-6 py-3">
                    Addrsss
                </th>
                <th scope="col" className="px-6 py-3 bg-gray-50 dark:bg-gray-800">
                    DOB
                </th>
                                <th scope="col" className="px-6 py-3">
                    Qualification
                </th>
                <th scope="col" className="px-6 py-3">
                    Job Role
                </th>
               <th scope="col" className="px-6 py-3">
                    Email
                </th>
                   <th scope="col" className="px-6 py-3">
                   
                </th>
                   <th scope="col" className="px-6 py-3">
                    
                </th>
            </tr>
        </thead>
        <tbody>
            {user.map((user,index)=>(
            <tr className="border-b border-gray-200 dark:border-gray-700 text-[#a56400] px-6 py-3" key={user._id||index}>
                
                <td  className='h-20'>{user.firstname}  {user.lastname}</td>
                <td>{user.gender}</td>
                <td>{user.address}</td>

                <td >
  {user.dob ? new Date(user.dob).toLocaleDateString("en-GB") : ""}
</td>

                <td>{user.qualification}</td>
                <td>{user.workposition}</td>
                <td>{user.email}</td>
                <td>
                    <Link to={`/adminedituser/${user._id}`}>
                    <Button className='bg-[#a56400] text-[#f4f2e2]' sx={{color:"#f4f2e2",background:"#a56400"}} >Edit</Button>
                    </Link></td>
             {/* <td><Button OnC  sx={{color:"#f4f2e2",background:"#860909ff"}} onClick={handleClick}>Delete</Button></td> */}
             <td><button onClick={(e)=>{handleClick(e,user._id)}} className='bg-[#860909ff] text-[#f4f2e2]'> Delete</button></td>

            </tr>
            ))}
        </tbody>
       
    </table>
</div>




    </div>
  )
}

export default AdminviewUsers