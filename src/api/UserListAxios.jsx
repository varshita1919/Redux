import axios from "axios";
import { useEffect, useState } from "react";
const UserListAxios=()=>{
    const [users,setUsers]=useState([]);
    const[loading,setLoading]=useState(true); 
    const[error,setError]=useState(null);

    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/users") //returns a promise
        .then((response)=>{
            setUsers(response.data)
            setLoading(false);
        })
        .catch((err)=>{
            setError(err.message)
            setLoading(false);
        })
    },[])
    if(loading){
        return <p>Loading User Details</p>
    }
    if(error){
        return <p>Error:{error}</p>
    }
    return(
        <div>
            <h2>User List Using Axios:</h2>
          <ul>
            {users.map((user)=>(
                <li key={user.id}>
                    <strong>{user.name}</strong> - {user.email}
                </li>
            ))}
          </ul>
        </div>
    )
}
export default UserListAxios;