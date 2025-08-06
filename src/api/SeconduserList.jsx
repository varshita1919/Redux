import { useState } from "react";
function SecondUserList(){
    const [users,setUsers]=useState([]);
        const[loading,setLoading]=useState(true); 
        const[error,setError]=useState(null);
    
        const fetchData=()=>{fetch("https://jsonplaceholder.typicode.com/users") //fetch returns a promise
            .then((response)=>{
                if(!response.ok){
                    throw new Error("Something went wrong....")
                }
               return  response.json();
    
            })
            .then((data)=>{
                setUsers(data);
                setLoading(false);
            })
            .catch((err)=>{
                setError(err.message);
                setLoading(false);
            })
    
        if(loading){
            return <p>Loading user details.....Please wait for some time</p>
        }
        if(error){
            return <p>Error: {error}</p>
        }

    }
        return(
            <div>
                <h2>User list: </h2>
                <ul>
                    {users.map((user)=>(
                        <li key={user.id}>
                            <strong>{user.name}</strong> - {user.email}
                        </li>
    
                    ))}
                </ul>
                <button onClick={fetchData}>Fetch User</button>
            </div>
        )
    }
    
export default SecondUserList;
