
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Createtodo = () => {
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  const [task, setTask] = useState({
    des: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask({ ...task, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8080/api/todo/createTodo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(task)
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.msg);
      }

      navigate("/userdashboard");

    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 px-4">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl border border-gray-200">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Create Todo
          </h1>

          <p className="text-gray-500 mt-2">
            Add a new task to your list.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">

          <div className="flex flex-col gap-2">
            <label className="text-gray-700 font-semibold">
              Task Description
            </label>

            <input
              type="text"
              placeholder="What do you need to do?"
              name="des"
              onChange={handleChange}
              value={task.des}
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 active:scale-95 transition duration-200 shadow-md"
          >
            Create Task
          </button>

        </form>

        <button
          onClick={() => navigate("/userdashboard")}
          className="w-full mt-4 text-gray-500 hover:text-blue-600 transition"
        >
          ← Back to Dashboard
        </button>

      </div>

    </div>
  );
};

export default Createtodo;
