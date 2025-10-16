import { useState } from "react"
import { Link } from "react-router-dom"

const LoginForm = () => {
  const [pass,setPass]=useState(true)
  const [errormsg,setErrormsg]=useState("");
  const [logind,setLogind]=useState({mail:"",pass:""})

  let authuser=localStorage.getItem("userdata");
  let authendicateuser=JSON.parse(authuser)
  let remember=()=>{
    setPass(!pass)
  }
  const getlogindata=(e)=>{
    setLogind({...logind,[e.target.name]:e.target.value.toLowerCase()})
  }
 
  
  const handelsubmit=(e)=>{
    e.preventDefault()
    const validation=()=>{
    if(logind.mail=="" && logind.pass=="") return"enter value"
    if(logind.mail!=authendicateuser.mail) return "enter valid username"
    if(logind.pass!=authendicateuser.password) return "enter valid password" 
    return ""
    }
   if(validation()) return setErrormsg(validation)
    alert("sucessfully login")
    setLogind({mail:"",pass:""})
    setErrormsg("")
    
  }
  return (<>
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md border border-gray-100">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h1>
          <p className="text-gray-600">Sign in to your account</p>
          <p className="text-red-600 text-2xl">{errormsg}</p>
        </div>
        
        <form onSubmit={handelsubmit} method="Post">
          <div className="space-y-6">
            <div>
              <label  className="block text-sm font-medium text-gray-700 mb-2">
                Mail
              </label>
              <input 
                type="email" 
                name="mail"
                value={logind.mail}
                onChange={getlogindata}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 outline-none"
                placeholder="Enter your E-mail"
              />
            </div>
            
            <div>
              <label  className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input 
                type={pass?"password":"text"} 
                name="pass"
                value={logind.pass}
                onChange={getlogindata}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 outline-none"
                placeholder="Enter your password" 
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input onChange={remember}
                  type="checkbox" 
                  id="remember"
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="remember" className="ml-2 text-sm text-gray-600">
                  Remember me
                </label>
              </div>
              <a href="#" className="text-sm text-blue-600 hover:text-blue-800 transition-colors duration-200 font-medium">
                Forgot password?
              </a>
            </div>
            
            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
            >
              Sign In
            </button>
            
            <div className="text-center">
              <p className="text-gray-600 text-sm">
                Don't have an account?
                <Link to="/registerform" className="text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200">
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  </>)
}

export default LoginForm