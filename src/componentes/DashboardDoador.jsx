import { FaHeart, FaUser, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const DashboardDoador = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-blue-100 via-cyan-50 to-white overflow-y-auto">
      {/* Cabeçalho */}
      <header className="backdrop-blur-md bg-white/80 border-b border-cyan-100 shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo e título */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-lg shadow-sm">
              <FaHeart className="text-white text-2xl" />
            </div>
            <h1 className="text-2xl font-extrabold text-sky-800 tracking-tight">
              Plataforma de Doações
            </h1>
          </div>

          {/* Ações de usuário */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/perfil")}
              className="flex items-center gap-2 text-sky-800 hover:text-cyan-600 transition"
            >
              <FaUser className="text-xl" />
              <span>Perfil</span>
            </button>
            <button
              onClick={() => navigate("/login")}
              className="text-sky-800 hover:text-red-500 transition"
            >
              <FaSignOutAlt className="text-xl" />
            </button>
          </div>
        </div>
      </header>

      {/* Conteúdo principal */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <section className="text-center">
          <h2 className="text-3xl font-semibold text-sky-900 mb-4">
            Bem-vindo(a) de volta, doador 💙
          </h2>
          <p className="text-gray-600 mb-8">
            Obrigado por continuar transformando vidas através das suas
            contribuições.
          </p>

          <div className="bg-white/80 backdrop-blur-lg border border-cyan-100 rounded-xl shadow-lg p-8 inline-block">
            <p className="text-lg text-gray-700 mb-3">
              Veja o histórico de suas ações solidárias ou descubra novas formas
              de ajudar.
            </p>
            <button
              onClick={() => navigate("/historico-doacoes")}
              className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-2 rounded-md font-semibold shadow-md hover:from-blue-600 hover:to-cyan-600 transition-all duration-300"
            >
              Ver todas as doações →
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default DashboardDoador;
