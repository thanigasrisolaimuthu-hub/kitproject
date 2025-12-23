import { Route, Routes } from "react-router-dom";
import Home from "./Components/Home";
import Nav from "./Components/Nav";
import NotFound from "./Components/NotFound";
import About from "./Components/About";
import './App.css'

function App(){
  //const [count,setCount]=useState(0)
  return(
    <>
    <Nav/>
    <section>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/About" element={<About/>}/>
      <Route path="*" element={<NotFound/>}/>
    </Routes>
    </section>
    </>
  )
}
export default App
