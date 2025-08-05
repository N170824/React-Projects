import Home from "./pages/home";
import { UserData } from "./pages/userData";
import { BrowserRouter,Routes,Route } from "react-router-dom";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/:id" element={<UserData/>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
