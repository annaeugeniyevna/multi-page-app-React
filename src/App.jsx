import { useState } from "react";
import {BrowserRouter, Routes, Route, Link} from "react-router-dom";
import {FaHome, FaInfoCircle, FaUser, FaBars, FaTimes} from "react-icons/fa";
import { PiFilmSlateDuotone } from "react-icons/pi";
import {ToastContainer, toast} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./pages/Home";
import About from "./pages/About";
import Movies from "./pages/Movies";
import Users from "./pages/Users";

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const notify = () => toast("Привіт!");
  return (
    <BrowserRouter>
    <nav className="bg-gray-800 p-4">
      <div className="flex justify-between items-center">

        {/*Десктоп меню */}
        <div className="hidden md:flex w-full gap-6 justify-center items-center">
          <Link to="/" className="text-white flex items-center gap-2">
          <FaHome/>Головна
          </Link>
          <Link to="/about" className="text-white flex items-center gap-2">
          <FaInfoCircle/>Про нас
          </Link>
          <Link to="/movies" className="text-white flex items-center gap-2">
          <PiFilmSlateDuotone />Фільми
          </Link>
          <Link to="/users" className="text-white flex items-center gap-2">
          <FaUser />Користувачі
          </Link>
          <button 
          onClick={notify}
          className="bg-blue-500 text-white px-4 py-2 rounded"
          >
          Показати повідомлення
          </button>
        </div>

        {/* Бургер кнопка */}
        <button 
        className="md:hidden text-white text-2xl"
        onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes/> : <FaBars/>}
        </button>
      </div>

      {/* Мобільне меню */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 mt-4">
          <Link to="/" className="text-white flex items-center gap-2" 
          onClick={() => setMenuOpen(false)}>
          <FaHome/>Головна
          </Link>
          <Link to="/about" className="text-white flex items-center gap-2" 
          onClick={() => setMenuOpen(false)}>
          <FaInfoCircle/>Про нас
          </Link>
          <Link to="/movies" className="text-white flex items-center gap-2" 
          onClick={() => setMenuOpen(false)}>
          <PiFilmSlateDuotone />Фільми
          </Link>
          <Link to="/users" className="text-white flex items-center gap-2"
          onClick={() => setMenuOpen(false)}>
          <FaUser />Користувачі
          </Link>
        </div>
      )}
    </nav>

    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/movies" element={<Movies/>}/>
      <Route path="/users" element={<Users/>}/>
    </Routes>
    <ToastContainer/>
    </BrowserRouter>
  );
}

export default App;