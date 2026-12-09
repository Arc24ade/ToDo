import React, { useEffect, useState } from 'react'
import TodoCard from '../component/TodoCard'
import { useNavigate } from 'react-router-dom';


const UserDashboard = () => {
  const navigate= useNavigate()

  const [dashboardData,setDashboardData]=useState([]);
  const token = localStorage.getItem('token');
  if(!token){
    navigate('/login')
  }
  

  useEffect(() => {

  const fetchTask = async () => {
    try {
      const response = await fetch(
        "http://localhost:8080/api/user/dashboard",
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.msg);
      }

      setDashboardData(data.usertasks);

    } catch (error) {
      console.log(error);
    }
  };

  fetchTask();

}, []);

const handleTaskDelete = (deletedId) => {
    setDashboardData(prev =>
        prev.filter(task => task.id !== deletedId)
    );
};
const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
};

const handleTodoComplete = (id) => {
  setDashboardData((prevTasks) =>
    prevTasks.map((task) =>
      task.id === id
        ? { ...task, status: "completed" }
        : task
    )
  );
};

  return (
    <div className='min-h-screen w-full bg-gray-200 '>
        <div>
            <div className=' flex justify-between m-5 p-5 rounded-xl  items-center shadow-lg bg-white'>
                <button className='bg-blue-400 p-4 rounded-xl text-xl text-white' onClick={()=>navigate('/createTodo')}>Craete Todo</button>
                <h1 className='text-4xl '>Todo</h1>
                <button className='text-4xl bg-red-500 p-2 rounded-xl text-white items-center' onClick={handleLogout}>Logout</button>
            </div>
            <div className=' border-gray-500 p-5 flex gap-5 flex-wrap'>
              {dashboardData.map((task)=> <TodoCard key={task.id} id={task.id} status={task.status} des={task.description} del={handleTaskDelete} onComplete={handleTodoComplete}/>)}
              
            </div>
        </div>
        
    </div>
  )
}

export default UserDashboard