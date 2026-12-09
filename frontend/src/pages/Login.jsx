import { useState } from "react"
import { useNavigate } from "react-router-dom"


const Login = () => {

  const [formData,setFormData]=useState({
    email:"",
    password:""
  })

  const handleChange= (e)=>{
    const {value,name}=e.target;
    setFormData({
      ...formData,[name]:value
    })
  }


  const navigate = useNavigate();

const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        const response = await fetch('http://localhost:8080/api/auth/login', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.msg);
            return;
        }

        localStorage.setItem("token", data.token);

        
        navigate("/userdashboard");

    } catch (error) {
        console.log(error);
    }
};

  return (
    <div className='min-h-screen bg-gray-200 flex justify-center item-center '>
      <div className='flex flex-col items-center justify-center p-10 gap-10'>
        <div>
          <h1 className='text-5xl'>Login</h1>
        </div>
        <form onSubmit={handleSubmit} className='bg-white flex flex-col justify-center items-center p-10 shadow-xl rounded-2xl p-20 gap-5'>
          <input type="text" placeholder='Enter Email' name="email" value={formData.email} onChange={handleChange} className='text-center w-full rounded-lg focus:border-green-500 shadow-sm outline-none border-2 border-gray-400 p-3' />
          <input type="text" placeholder='Enter Password' name="password" value={formData.password} onChange={handleChange} className='text-center w-full rounded-lg focus:border-green-500 outline-none shadow-sm border-2 border-gray-400 p-3'/>
          <button type='submit' className='bg-blue-500 p-3 boder-2 rounded-lg text-white outline-none hover:bg-blue-700 focus:bg-blue-700'>Login</button>
        </form>
      </div>

    </div>
  )
}

export default Login