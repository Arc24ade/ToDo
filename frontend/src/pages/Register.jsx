import { useEffect, useState } from "react";

const Register = () => {

const [formData,setFormData]=useState({
  name:"",
  email:"",
  age:"",
  password:""
})
  
const handleChange = (e)=>{
  const {name,value}=e.target;
  setFormData({
    ...formData,[name]:value
  })
}



const onSubmit = async (e) => {
    e.preventDefault();

    try {
        const response = await fetch("http://localhost:8080/api/auth/register", {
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

        console.log(data);
        alert(data.msg);

    } catch (error) {
        console.log(error);
        alert("Something went wrong!");

    } finally {
        setFormData({
            name: "",
            email: "",
            age: "",
            password: ""
        });
    }
};


  return (
    <>
    <div className='border-2 text-center flex min-h-screen justify-center items-center bg-gray-200 '>
        <div className='p-10 flex flex-col gap-10 justify-center items-center rounded-lg w-full shadow-2xl'>
        <div className='text-3xl'>Create Your Account</div>
        <div className='border-2 border-gray-100 p-20 w-120 flex flex-col shadow-lg bg-white rounded-xl'>
            <form onSubmit={onSubmit} className='flex flex-col justify-center items-center text-center gap-4 '>
                <input type="text" placeholder='Enter your name!' name="name"  value={formData.name} onChange={handleChange} className="border border-gray-400 p-3 rounded-xl w-full outline-none focus:border-green-500 text-center shadow-sm"/>
                <input type="email" placeholder='Enter your Email'name="email"  value={formData.email} onChange={handleChange} className="border border-gray-400 p-3 rounded-xl w-full outline-none focus:border-green-500 text-center  shadow-sm"  />
                 <input type="number" placeholder='Enter your Age' name="age"  value={formData.age} onChange={handleChange} className="border border-gray-400 p-3 rounded-xl w-full outline-none focus:border-green-500 text-center shadow-sm"/>
                <input type="password" placeholder='Enter your Password' name="password"  value={formData.password} onChange={handleChange} className="border border-gray-400 p-3 rounded-xl w-full outline-none focus:border-green-500 text-center shadow-sm"/>      
                <button type='submit' className='bg-blue-500 p-3 border-2 rounded-lg text-white border-white hover:bg-blue-600 focus:border-blue-900 focus:outline-none'>Register</button>
            </form>
        </div>
    </div>
    </div>
    </>
  )
}

export default Register;