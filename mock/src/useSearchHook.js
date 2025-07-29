import { useState } from "react";


const useSearchHook = () => {
    const [user, setUser] = useState([]);
const getUser = async(field) => {
    try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users?q=${field}`);
        const data = await res.json();
        console.log(data);
        setUser(data);

    } catch (error) {
        console.error("Error fetching user data:", error);
    }
}


return {user, getUser};


}

export default useSearchHook;