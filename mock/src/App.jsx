import { useEffect, useState } from "react";


function App() {

  const [field,setField] = useState("");
  const [tasks,setTasks] = useState([]);

useEffect(() => {
  const storedTasks = JSON.parse(localStorage.getItem("tasks"));
  if (storedTasks) {
    setTasks(storedTasks);
  }
},[])

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(field);

    if (field.trim()) {
      setTasks([...tasks, field]);
      setField("");
    }

    localStorage.setItem("tasks", JSON.stringify([...tasks, field]));

  }

  const handleDelete = (index) => {
    return () => {
      const updatedTasks = tasks.filter((_, i) => i !== index);
      setTasks(updatedTasks);
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    } 
  }

  return ( 
    <div className="bg-gray-900 min-h-screen text-white p-5">
    <div className="text-center mt-5">
      <h1 className="text-3xl ">TODO LIST</h1>
      <p className="text-lg">Welcome to my TODO List app</p>
    </div>

    <form 
    action=""
    className="flex justify-center items-center mt-10 gap-5">
      <input   
      type="text"
      value={field}
      onChange={(e) => setField(e.target.value)}
      required 
      placeholder="Add a task" 
      className="border border-gray-300 rounded p-2 w-1/3"
      />
      <button 
      onClick={handleSubmit}
      disabled={!field}
      type="submit"
      className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Add Task</button>
    </form>

    <div>
      <ul className="mt-5">
        {tasks.map((task,i) => (
          <li key={i} className="my-2 border-b-2 ">
            <div className="flex justify-between items-center p-2">
              <p>{task}</p>
              <button
              type="button"
              onClick={handleDelete(i)}
              >
                <span className="text-red-500 hover:text-red-700">Delete</span>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
    </div>
  )
}

export default App
