import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home/Home";
import Perfil from "../pages/Perfil/Perfil";
import Sobre from "../pages/Sobre/Sobre";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/perfil" element={<Perfil />} />
      <Route path="/sobre" element={<Sobre />} />
    </Routes>
  );
}

;
