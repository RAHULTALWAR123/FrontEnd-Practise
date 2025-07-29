// import { useEffect, useState } from "react";

import { useEffect, useState } from "react";
import useSearchHook from "./useSearchHook";


function App() {

//   const [field,setField] = useState("");
//   const [tasks,setTasks] = useState([]);

// useEffect(() => {
//   const storedTasks = JSON.parse(localStorage.getItem("tasks"));
//   if (storedTasks) {
//     setTasks(storedTasks);
//   }
// },[])

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(field);

//     if (field.trim()) {
//       setTasks([...tasks, field]);
//       setField("");
//     }

//     localStorage.setItem("tasks", JSON.stringify([...tasks, field]));

//   }

//   const handleDelete = (index) => {
//     return () => {
//       const updatedTasks = tasks.filter((_, i) => i !== index);
//       setTasks(updatedTasks);
//       localStorage.setItem("tasks", JSON.stringify(updatedTasks));
//     } 
//   }

const [field, setField] = useState("");
// const {data} = getUser(field);

const {user, getUser} = useSearchHook();

useEffect(() => {
  console.log(field);
  if (field.trim()) {
    getUser(field);
  }
},[field, getUser])

const handleSubmit = (e) => {
  e.preventDefault();
  console.log(field); 
  if (field.trim()) {
    getUser(field);
    setField("");
  }
}


  return ( 
    <div className="bg-gray-900 min-h-screen text-white p-5">
    <div className="text-center mt-5">
      <h1 className="text-3xl ">Search Engine</h1>
      <p className="text-lg">Welcome to my Search Engine</p>
    </div>

    {/*<form 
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
    </div> */}

    <form className="flex justify-center items-center mt-10 gap-5 mx-auto">
      <input 
        type="text" 
        placeholder="Search..." 
        value={field}
        onChange={(e) => setField(e.target.value)}
        className=" p-2 border border-gray-300 rounded"
      />
      <button 
        type="submit" 
        onClick={handleSubmit}
        className=" bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded "
      >
        Search
      </button>
    </form>

    <div>
      {field && user && user.length > 0 ? ( 
      <>
      {user.map ((u) => (
        <h1 className="text-2xl" key={u.id}>{u.name}</h1>
      ))}
      </>
      ) : (
        <p className="text-center mt-5">No user found</p>
      )}
      
    </div>

  
    </div>
  )
}

export default App
