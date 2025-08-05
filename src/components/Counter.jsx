import { useSelector,useDispatch } from "react-redux"


function Counter(){
    const count=useSelector(state=>state.count)
    const dispatch=useDispatch(); //to dispatch action
    return(
        <div>
                <h2>Counter:{count}</h2>
                <button onClick={()=>dispatch({type:'increment'})}>Increment</button>
                <button onClick={()=>dispatch({type:'decrement'})}>Decrement</button>
        </div>
    )
}
export default Counter;