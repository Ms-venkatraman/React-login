import { Route, Routes } from 'react-router-dom'
import './App.css'
import LoginForm from './components/LoginForm'
import RegisterForm from './components/RegisterForm'

function App() {

  return (
    <>
     <Routes>
      <Route path="/" element={<LoginForm/>} />
      <Route path='/login' element={<LoginForm/>}></Route>
      <Route path="/registerform" element={<RegisterForm/>}></Route>
     </Routes>
    </>
  )
}

export default App
