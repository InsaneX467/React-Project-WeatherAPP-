import {BrowserRouter, Routes , Route , Link} from "react-router-dom";
import Home from './pages/Home';
import Contact from "./pages/Contact";
import Weather from "./pages/Weather";
import Skills from "./pages/Skills";
import Education from "./pages/Education";
import Footer from "./Components/Footer";
import './App.css'

function App() {
  return(
    <BrowserRouter>
      <nav>
        <Link to="/Home">Home</Link>|{""}
        <Link to="/Contact">Contact</Link> | {" "}
        <Link to="/Skills">Skills</Link> | {" "}
        <Link to="/Weather">Weather</Link> | {" "}
        <Link to="/Education">Education</Link> | {" "}
      </nav>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Contact" element={<Contact/>}/>
        <Route path="/Skills" element={<Skills/>}/>
        <Route path="/Weather" element={<Weather/>}/>
        <Route path="/Education" element={<Education/>}/>

        <Route path="*" element={<h2>Page Not FOUND</h2>}/>
      </Routes>
      <Footer />
    </BrowserRouter>
  );
  
}

export default App
