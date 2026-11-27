import { Routes, Route } from 'react-router-dom';
import './App.css'
import Signup from './pages/singup'
import Login from './pages/Login'
import Home from './pages/Home'
function App() {
  return (
    <>
     <Routes>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/' element={<Home/>}></Route>

     </Routes>
    </>
  )
}

export default App
