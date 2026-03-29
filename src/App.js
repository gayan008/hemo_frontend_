import { Routes, Route, useLocation } from "react-router-dom";
// import ReactDOM from "react-dom/client";
import Home from "../src/Main/Home";
import About from "../src/Main/About";
import Navbar from "./components/Navbar";
import AdminLogin from "./Admin/AdminLogin";
import { ScrollToTop } from "./components/scrolltoTop";
import { useEffect, useState } from "react";
import DonateNew from "./Main/DonatePage";
import RequestNew from "./Main/RequestPage";
import Register from "./Main/Register";
import Login from "./Main/Login";
import "./App.css";
import AOS from "aos";
import "aos/dist/aos.css";

function Preloader() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);
  
  if (!loading) return null;
  return (
    <div className="hemo-preloader">
      <div className="hemo-preloader-spinner"></div>
      <div className="hemo-preloader-text">Loading Hemo</div>
    </div>
  );
}

export default function App() {
  // useEffect(() => {
  //   const head = document.querySelector("head");

  //   const script1 = document.createElement("script");
  //   script1.innerHTML = db_transactions;
  //   head.appendChild(script1);
  //   // const script2 = document.createElement("script");
  //   // script2.innerHTML = donation_js;
  //   // head.appendChild(script2);

  //   return () => {
  //     head.removeChild(script1);
  //     // head.removeChild(script2);
  //   };
  //   // script.setAttribute("type", "module");
  // }, []);

  const [navtoggle, setNavToggle] = useState(true);
  var path_location = useLocation();

  useEffect(() => {
    if (
      path_location.pathname === "/admin"
    ) {
      setNavToggle((navtoggle) => false);
    } else {
      setNavToggle((navtoggle) => true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path_location.pathname]);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 50,
    });
  }, []);

  return (
    <div>
      <Preloader />
      {navtoggle ? <Navbar /> : <></>}
      <ScrollToTop />
      <Routes>
        <Route exact path="/" index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/donate" element={<DonateNew />} />
        <Route path="/request" element={<RequestNew />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminLogin />} />
      </Routes>
    </div>
  );
}
