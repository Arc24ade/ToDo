import {BrowserRouter, Route, Routes} from "react-router-dom"
import Login from './pages/Login'
import Register from './pages/Register'
import UserDashboard from './pages/UserDashboard'
import Createtodo from "./pages/Createtodo"

import TodoUpdate from "./pages/TodoUpdate"


const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Register/>}></Route>
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/userdashboard' element={<UserDashboard/>}></Route>
      <Route path="/createTodo" element={<Createtodo/>}></Route>
      <Route path="/updateTodo/:id" element={<TodoUpdate/>}></Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App