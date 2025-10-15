import "./App.css";
import {Routes,Route} from 'react-router-dom'
import { About } from "./pages/About";
import Navbar from "./components/Navbar";
import Resume from "./pages/Resume";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
function App() {
  return (
    <div>
      <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<About></About>}></Route>
        <Route path="/Resume" element={<Resume></Resume>}></Route>
        <Route path="/Projects" element={<Projects></Projects>}></Route>
        <Route path="/Contact" element={<Contact></Contact>}></Route>
      </Routes>
    </div>
  );
}

export default App;
