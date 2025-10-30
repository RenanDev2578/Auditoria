import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

const DetalhesDoacoes = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-blue-100 via-cyan-50 to-white">
      {/* Cabeçalho */}
      <header className="backdrop-blur-md bg-white/70 shadow-md border-b border-cyan-100">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate("/historico-doacoes")}
            className="text-cyan-600 hover:text-cyan-700 transition-colors"
          >
            <FaArrowLeft className="text-2xl" />
          </button>
          <h1 className="text-2xl font-bold text-sky-800 tracking-tight">
            Detalhes da Doação
          </h1>
        </div>
      </header>

      {/* Conteúdo principal */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white/80 backdrop-blur-lg rounded-xl shadow-xl p-8 border border-cyan-100">
          <h2 className="text-xl font-semibold text-sky-800 mb-6">
            Informações da sua contribuição 💙
          </h2>

          <div className="space-y-3 text-gray-700">
            <p>
              <strong>Valor:</strong> R$ 120,00
            </p>
            <p>
              <strong>Data:</strong> 25/10/2025
            </p>
            <p>
              <strong>Organização:</strong> Instituto Luz & Esperança
            </p>
            <p>
              <strong>Status:</strong> Confirmada ✅
            </p>
            <p>
              <strong>Mensagem:</strong> “A solidariedade é a chama que ilumina
              o futuro.”
            </p>
          </div>

          <div className="mt-8 flex justify-end">
            <button
              onClick={() => navigate("/historico-doacoes")}
              className="px-6 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-md font-medium shadow-md hover:from-blue-600 hover:to-cyan-600 transition-all duration-300"
            >
              Voltar ao histórico
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DetalhesDoacoes;
