import { combineReducers } from "redux";
import PizzaReducer from "./pizza/PizzaReducers";
import BurgerReducer from "./burger/BurgerReducers";

const rootReducer=combineReducers({
    pizza:PizzaReducer,
    burger:BurgerReducer
})

export default rootReducer;