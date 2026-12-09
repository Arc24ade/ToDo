
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const TodoUpdate = () => {
  const token = localStorage.getItem("token");
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    des: "",
    status: "pending"
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Submit updated Todo
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `http://localhost:8080/api/todo/updateTodo/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            des: formData.des,
            status: formData.status
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.msg);
      }

      console.log(data.msg);
      navigate("/userdashboard");

    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-200">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        <div className="mb-4">
          <label>Task</label>

          <input
            type="text"
            name="des"
            placeholder="Enter task"
            value={formData.des}
            onChange={handleChange}
            className="border p-2 w-full rounded"
            required
          />
        </div>

        <div className="mb-4">
          <label>Status</label>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          >
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded w-full"
        >
          Update Todo
        </button>
      </form>
    </div>
  );
};

export default TodoUpdate;
