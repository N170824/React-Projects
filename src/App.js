import './App.css';
import {Provider} from 'react-redux';
import store from './components/redux/store';
import PizzaBox from './components/PizzaBox';
import HookContainer from './components/HooksContainer';
import BurgerBox from './components/BurgerBox';
import CustomerChoice from './components/CustomerChoice';
import ProductsContainer from './components/ProductsContainer';
function App() {
  return (
    <Provider store={store}>
      <PizzaBox/>
      <BurgerBox/>
      <CustomerChoice/>
       <HookContainer/>
      <ProductsContainer/>
    </Provider>
  );
}

export default App;
