import { useState } from "react";
import reactLogo from "./assets/react.svg";
import "./App.css";
import Products from "./Components/Products";
import { Route, Routes } from "react-router-dom";
import UpdateForm from "./Components/UpdateForm";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Routes>
        <Route path="/" element={<Products />} />

        <Route path="/update/:id" element={<UpdateForm />} />
      </Routes>
    </>
  );
}

export default App;
