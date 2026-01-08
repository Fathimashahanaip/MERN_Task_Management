import { PaperClipIcon } from '@heroicons/react/20/solid'
import { Button } from '@mui/material'
import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import back from '../assets/images/back.png'

export default function Adminprofileview() {


  const [profile, setprofile] = useState({})
  //  localStorage.setItem("adminid", profile._id);
  // const  adminid=localStorage.getItem("adminid")
  const {id}=useParams()

    const token = localStorage.getItem("token")
    // const { id } = useParams();

  useEffect(() => {
    
const profileview=async () => {
  try {
    
    // const token=localStorage
    
     const res= await axios.get(`http://localhost:5000/api/admin/adminid/${id}`,{ headers: { Authorization: `Bearer ${token}` }})
    
     
     console.log(res.data,"profile view")
     setprofile(res.data)



    
  } catch (error) {
    console.log(error,"error while loading Admin profile")
    
  }
  
}
  

        

      //       // const adminid=localStorage.getItem(adminid)
     
      
      // .then(res=>setprofile(res.data),console.log(res.data,"profile view is done"))
      // .catch(error=>console.error(error,"error while loading Admin profile"))

    

profileview();
 
  },[id,token])

    if(!profile) return <p>loading....</p>


    console.log(profile._id)
  return (
 
    <div className='mb-6 flex justify-center'>
{/* {         profile.map((data)=>{ */}
 
     



      <div className="max-w-lg rounded overflow-hidden shadow-lg items-center w-full">

  <div className="px-6 py-4 items-center">
    
 
 <div className='flex items-center justify-center ' >
        <h1 className="text-base/7 text:xl font-bold text-[#a56400] mb-10 font-bold text-xl mb-2 pb-6 mb-6">Profile</h1>
        {/* <p className="mt-1 max-w-2xl text-sm/6 text-gray-500">Personal details and application.</p> */}
      </div>
      <div className='flex '>
        <div className='flex-cols'>
        <h2 className=' text-[#a56400]'>Hello </h2>

        </div>
        <div>
        <h1 className='pl-4 font-bold text-green-900 text-2xl flex items-center justify-center'>" {profile.firstname+ " "+profile.lastname}"</h1>


        </div>
      </div>
      
      <div className="mt-6 border-t border-gray-100">
        <dl className="divide-y divide-gray-100">
          <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-2 sm:px-0">
            <dt className="text-sm/6 font-medium text-[#a56400] ">First name</dt>
            <dd className="mt-1 text-sm/6 text-[#a56400] sm:col-span-2 sm:mt-0">{profile.firstname}</dd>
          </div>
          <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-2 sm:px-0">
            <dt className="text-sm/6 font-medium text-[#a56400]">lastname</dt>
            <dd className="mt-1 text-sm/6 text-[#a56400] sm:col-span-2 sm:mt-0">{profile.lastname}</dd>
          </div>
          <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
            <dt className="text-sm/6 font-medium text-[#a56400]">Gender</dt>
            <dd className="mt-1 text-sm/6 text-[#a56400] sm:col-span-2 sm:mt-0">{profile.gender}</dd>
          </div>
                    <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
            <dt className="text-sm/6 font-medium text-[#a56400]">Company name</dt>
            <dd className="mt-1 text-sm/6 text-[#a56400] sm:col-span-2 sm:mt-0">{profile.companyname}</dd>
          </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
            <dt className="text-sm/6 font-medium text-[#a56400]">Email address</dt>
            <dd className="mt-1 text-sm/6 text-[#a56400] sm:col-span-2 sm:mt-0">{profile.email}</dd>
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
              <Link to={`/adminprofileedit/${profile._id}`} className="flex w-full justify-center rounded-md bg-[#a56400] px-3 py-1.5 text-sm/6 font-semibold text-white shadow-sm hover:bg-gray-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
              Edit
               </Link>
               

             
           
            </div>
          </dl>
      </div>
      
      


  </div>
                     <div className='fixed justify-center'>
                 <div className='fixed items-center'>
                   <a href={`/adminav/${id}`} style={{color:'#a56400'}}><img src={back} alt=""/>Back</a>
               
                 </div>
               </div>
  

</div>


           
    {/* })
  }
        */}
    </div>
  )
}
