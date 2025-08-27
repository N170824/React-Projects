import { combineReducers } from "redux";
import PizzaReducer from "./pizza/PizzaReducers";
import BurgerReducer from "./burger/BurgerReducers";
import ProductReducer from "./products/ProductsReducers";

const rootReducer=combineReducers({
    pizza:PizzaReducer,
    burger:BurgerReducer,
    product:ProductReducer
})

export default rootReducer;