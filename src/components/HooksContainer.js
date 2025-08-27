import { useDispatch, useSelector } from "react-redux";
import { orderPizza } from "./redux";
function HookContainer(props){

    const pizzaBase=useSelector(state=>state.pizzaBase)
    const dispatch=useDispatch();
    return (
        <div className="container">
            <h2 className="text">Number Of Pizza Base Available {pizzaBase}</h2>
            <button className="btn" onClick={()=>dispatch(orderPizza())}>Order Pizza</button>
        </div>
    )
}
export default HookContainer;