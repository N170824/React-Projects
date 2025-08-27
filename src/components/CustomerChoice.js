import { useState } from "react";
import { orderBurger } from "./redux";
import { connect } from "react-redux";

function CustomerChoice(props){
    const [number,setNumber]=useState(1);
    return (
        <div className="container">
            <h2 className="text">Number Of Burger Buns Available {props.burgerBuns }</h2>
            <input type='number' className="input-field" placeholder="Enter No.Of Burgers U Want" value={number} onChange={(e)=>setNumber(e.target.value)}/>
            <button className="btn" onClick={()=>props.orderBurger(number)}>Order Burger</button>
        </div>
    )
}

const mapStateToProps=(state)=>{
    return{
       burgerBuns:state.burger.burgerBuns

    }
}
 
const mapDispatchToProps=(dispatch)=>{
    return{
        orderBurger:(number)=>dispatch(orderBurger(number))
    }
}

export default connect (mapStateToProps,mapDispatchToProps)(CustomerChoice);