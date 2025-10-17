import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/home/Home";
import Configurator from "./pages/configurator/Configurator";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/configurator" element={<Configurator />}></Route>
    </Routes>
  );
}

export default App;
