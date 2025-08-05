
import { useSelector ,useDispatch} from "react-redux"
import { addtoCart } from "../new_redux/action"
const products=[
    {id:100,name:"iphone",price:150000},
    {id:200,name:"samsung phone",price:85000},
    {id:300,name:"oppo phone",price:45000},
    {id:400,name:"motorola phone",price:75000},
]

function ProductList(){
    const dispatch=useDispatch()
    return(
        <div>
            <h2>Products:</h2>
            {products.map(product=>(
                <div key={product.id} style={{marginBottom:'10px'}}>
                    <span>{product.name}::{product.price}</span>
                    <button 
                    style={{marginLeft:'10px'}}
                    onClick={()=>dispatch(addtoCart(product))}>Add to Cart</button>
                </div>
            ))}
        </div>
    )
}

export default ProductList;