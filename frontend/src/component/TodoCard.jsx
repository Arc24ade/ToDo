import { useNavigate } from "react-router-dom";

const TodoCard = ({id,status,des,del,onComplete}) => {
   const token = localStorage.getItem('token');
   const navigate= useNavigate()

  const handleDelete = async () => {
   
    try {
        const res = await fetch(
            `http://localhost:8080/api/todo/delTodo/${id}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.msg);
        }
        del(id)


        console.log(data.msg);

    } catch (error) {
        console.log(error.message);
    }
};

const handleComplete = async () => {
  try {
    const res = await fetch(`http://localhost:8080/api/todo/completeTodo/${id}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.msg);
    }
    onComplete(id)

    console.log(data.msg);

    // Update UI here

  } catch (error) {
    console.log(error.message);
  }
};
  return (
    <div className='bg-white w-full max-w-md p-6 rounded-2xl shadow-lg border border-gray-200'>

    
      <div className='flex justify-between items-center mb-4'>
        <span className='text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full'>
          {id}
        </span>

        <span className='text-sm font-semibold text-yellow-700 bg-yellow-100 px-3 py-1 rounded-full'>
          {status}
        </span>
      </div>

     
      <div className='mb-6'>
        <h2 className='text-2xl font-bold text-gray-800'>
          {des}
        </h2>

        <p className='text-gray-500 mt-2'>
          Your task is waiting to be completed.
        </p>
      </div>

  
      <div className='flex gap-3'>
        <button className='flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition' onClick={handleComplete}>
          Complete
        </button>

        <button className='flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition' onClick={()=>navigate(`/updateTodo/${id}`)}>
          Update
        </button>

        <button className='flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition' onClick={handleDelete}>
          Delete
        </button>
      </div>

    </div>
  )
}

export default TodoCard
