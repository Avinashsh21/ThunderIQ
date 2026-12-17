import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Landing from "./pages/Landing"; import Dashboard from "./pages/Dashboard"; import Nowcasting from "./pages/Nowcasting"; import Lightning from "./pages/Lightning";
import Alerts from "./pages/Alerts"; import Portal from "./pages/Portal"; import Safety from "./pages/Safety"; import About from "./pages/About"; import Login from "./pages/Login";
export default function App() {
  return <Routes><Route element={<Layout />}><Route path="/" element={<Landing />} /><Route path="/dashboard" element={<Dashboard />} /><Route path="/nowcasting" element={<Nowcasting />} />
    <Route path="/lightning" element={<Lightning />} /><Route path="/alerts" element={<Alerts />} /><Route path="/portal" element={<Portal />} /><Route path="/safety" element={<Safety />} />
    <Route path="/about" element={<About />} /><Route path="/login" element={<Login />} /><Route path="*" element={<div className="wrap"><h1>Page not found</h1></div>} /></Route></Routes>;
}
