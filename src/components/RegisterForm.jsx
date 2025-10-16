import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

const RegisterForm =()=> {
  const [userdetail,setUserdetail]=useState({firstname:"",lastname:"",mail:"",password:"",confirmpassword:"",checkbox:""})
  const [errormsg,setErrormsg]=useState("")
  let navigation=useNavigate()
  

  const getdata=(e)=>{
    setUserdetail({...userdetail,[e.target.name]:e.target.value.toLowerCase()})
  }

  
  
  const handlesubmit=(e)=>{
    e.preventDefault()
    const validation=()=>{
    if(userdetail.firstname ==="" && userdetail.lastname===""&&userdetail.mail==="" && userdetail.password==="") return "Please Enter value"
    if(!userdetail.mail.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)) return "Enter valid Mail!"
    if(userdetail.password.length!=6) return "Enter password 6 character"
    if(userdetail.password!=userdetail.confirmpassword)return "Password doesn't Match !"
    if(userdetail.checkbox=="")return "accept terms & conditions !"
    }

    if(validation()) return setErrormsg(validation())
      setErrormsg("")
    const data= JSON.stringify(userdetail);
    localStorage.setItem("userdata",data)
    
   alert("sucessfully registered")   
    navigation('/login')
    setUserdetail({firstname:"",lastname:"",mail:"",password:"",confirmpassword:"",checkbox:""})

    
  }


  return (<>
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md border border-gray-100">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Create Account</h1>
          <p className="text-gray-600">Join us today</p>
          <p className="text-red-600  text-2xl">{errormsg}</p>
        </div>
        
        <form onSubmit={handlesubmit} method="post">
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  First Name <b className="text-red-600">*</b>
                </label>
                <input 
                  type="text" 
                  name="firstname"
                  value={userdetail.firstname}
                  onChange={getdata}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 outline-none"
                  placeholder="John" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name<b className="text-red-600">*</b>
                </label>
                <input 
                  type="text" 
                  name="lastname"
                  onChange={getdata}
                  value={userdetail.lastname}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 outline-none"
                  placeholder="Doe"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address<b className="text-red-600">*</b>
              </label>
              <input 
                type="email" 
                name="mail"
                onChange={getdata}
                value={userdetail.mail}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 outline-none"
                placeholder="john@example.com" 
              />
            </div>
            
            <div>
              <label  className="block text-sm font-medium text-gray-700 mb-2">
                Password<b className="text-red-600">*</b>
              </label>
              <input 
                type="password" 
                name="password"
                onChange={getdata}
                value={userdetail.password}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 outline-none"
                placeholder="Create a password" 
              />
            </div>
            
            <div>
              <label  className="block text-sm font-medium text-gray-700 mb-2">
                Confirm Password<b className="text-red-600">*</b>
              </label>
              <input 
                type="password" 
                name="confirmpassword"
                onChange={getdata}
                value={userdetail.confirmpassword}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 outline-none"
                placeholder="Confirm your password" 
              />
            </div>
            
            <div className="flex items-center">
              <input 
                type="checkbox" 
                name="checkbox"
                onChange={getdata}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <label  className="ml-2 text-sm text-gray-600"><b className="text-red-600">* </b>
                 I agree to the{'give my details'}
                <a href="#" className="text-purple-600 hover:text-purple-800 font-medium">
                  Terms & Conditions
                </a>
              </label>
            </div>
            
            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
            >
              Create Account
            </button>
            
              </div> 
              </form>
               
            <div className="text-center pt-4 border-t border-gray-200">
              <p className="text-gray-600 text-sm">
                Already have an account?{' '}
                <Link to="/login" className="text-purple-600 hover:text-purple-800 font-medium transition-colors duration-200">
                  Sign in
                </Link>
              </p>
            </div>
        </div>
       
     
    </div>
  </>)
}

export default RegisterForm