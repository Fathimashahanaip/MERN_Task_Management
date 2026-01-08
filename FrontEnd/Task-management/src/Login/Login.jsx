
import axios from 'axios'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
export default function Login() {
  const [logindata, setlogindata] = useState({
    email:"",
    password:""
  })
  const {id}=useParams()

const navigate=useNavigate()

  const handleChange=async (e) => {
    setlogindata({...logindata,[e.target.name]:e.target.value})
    
  }
  const handleSubmit=async (e) => {
    e.preventDefault()
    try {

      const res= await axios.post('http://localhost:5000/api/login',logindata)
// localStorage.setItem("adminid", res.data._id);  // store admin _id
// localStorage.setItem("token", res.data.token);



// const adminid = localStorage.getItem("adminid");
const id=res.data.id
   

      if(res.data.role=='User'){

    
        navigate(`/usernav/${id}`)

      }
      else if(res.data.role=="Admin"){
        navigate(`/adminav/${id}`)
      }
      console.log(res.data,"login Successfull")
      console.log(logindata)
      console.log(res.data.id)
      // localStorage.setItem("adminid",res.data.id)
      // localStorage.setItem("userid",res.data.id)
      // const adminid=localStorage.getItem("adminid")
      // console.log(adminid)
      
    } catch (error) {
      console.log(error,"login unsuccessfull")
    }
    
  }



  return (
    <>

      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">

        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          {/* <img
            alt="Your Company"
            src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
            className="mx-auto h-10 w-auto"
          /> */}
          <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-[#a56400]">
            Sign in to your account
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form action="#" method="POST" className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm/6 font-medium text-[#a56400]">
                Email address
              </label>
              <div className="mt-2">
                <input
                onChange={handleChange}
                  id="email"
                  name="email"
                  type="email"
                  required
          
                  autoComplete="email"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm/6 font-medium text-[#a56400]">
                  Password
                </label>
                <div className="text-sm">
                  <a href="#" className="font-semibold text-[#a56400] hover:text-gray-900">
                    Forgot password?
                  </a>
                </div>
              </div>
              <div className="mt-2">
                <input
                onChange={handleChange}
                  id="password"
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                
                className="flex w-full justify-center rounded-md bg-[#a56400] px-3 py-1.5 text-sm/6 font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Sign in
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm/6 text-gray-500">
            Not a member?{' '}
          <a href="/adminreg" className="font-semibold text-[#a56400] hover:text-gray-500">
             Admin create new Account
            </a>
            
          </p>
        </div>
      </div>
    </>
  )
}
