import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";

// Telas de acesso
import Login from "./componentes/Login";
import RegisterForm from "./componentes/RegisterForm";

// Telas do doador
import DashboardDoador from "./componentes/DashboardDoador";
import DetalhesDoacoes from "./componentes/DetalhesDoacoes";
import HistoricoDoacoes from "./componentes/HistoricoDoacoes";
import PerfilDoador from "./componentes/PerfilDoador";

function App() {
  return (
    <div className="relative w-screen h-screen flex justify-center items-center overflow-hidden">
      {/* Fundo com degradê profundo */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A2540] via-[#1976D2] to-[#64B5F6] animate-gradient-slow"></div>

      {/* Camada de brilho sutil */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(255,255,255,0.15),transparent_70%)]"></div>

      {/* Conteúdo principal */}
      <div className="relative z-10 flex justify-center items-center w-full h-full">
        <BrowserRouter>
          <Routes>
            {/* Rotas públicas */}
            <Route path="/" element={<RegisterForm />} />
            <Route path="/login" element={<Login />} />

            {/* Rotas do doador */}
            <Route path="/dashboard" element={<DashboardDoador />} />
            <Route path="/historico-doacoes" element={<HistoricoDoacoes />} />
            <Route path="/detalhes-doacoes" element={<DetalhesDoacoes />} />
            <Route path="/perfil" element={<PerfilDoador />} />
          </Routes>
        </BrowserRouter>
      </div>
    </div>
  );
}

export default App;
