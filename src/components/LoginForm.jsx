import { useState } from "react"
import { Link } from "react-router-dom"

const LoginForm = () => {
  const [pass,setPass]=useState(true)
  
  let remember=()=>{
    setPass(!pass)
  }
  return (<>
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md border border-gray-100">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h1>
          <p className="text-gray-600">Sign in to your account</p>
        </div>
        
        <form method="Post">
          <div className="space-y-6">
            <div>
              <label htmlFor='username' className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <input 
                type="text" 
                name="username"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 outline-none"
                placeholder="Enter your username" required
              />
            </div>
            
            <div>
              <label htmlFor="pass" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input 
                type={pass?"password":"text"} 
                name="pass"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 outline-none"
                placeholder="Enter your password" required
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