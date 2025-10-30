import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

const DetalhesDoacoes = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-blue-100 via-cyan-50 to-white">
      {/* Cabeçalho */}
      <header className="backdrop-blur-md bg-white/70 shadow-lg border-b border-sky-100">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate("/historico-doacoes")}
            className="text-sky-600 hover:text-sky-700 transition-colors"
          >
            <FaArrowLeft className="text-2xl" />
          </button>
          <h1 className="text-2xl font-bold text-sky-800 tracking-tight">
            Detalhes da Doação
          </h1>
        </div>
      </header>

      {/* Conteúdo principal */}
      <main className="max-w-4xl mx-auto px-6 py-10">
        <div className="bg-white/80 backdrop-blur-lg shadow-xl rounded-xl border border-sky-100 p-8 transition-all">
          <h2 className="text-xl font-semibold text-sky-800 mb-4">
            Informações da Doação 💙
          </h2>

          <div className="space-y-3 text-gray-700">
            <p>
              <strong>Valor:</strong> R$ 150,00
            </p>
            <p>
              <strong>Data:</strong> 15/10/2025
            </p>
            <p>
              <strong>Organização:</strong> Instituto Esperança
            </p>
            <p>
              <strong>Status:</strong> Confirmada ✅
            </p>
            <p>
              <strong>Mensagem:</strong> “Acredite — cada contribuição é uma
              semente de esperança.”
            </p>
          </div>

          <div className="mt-8">
            <button
              onClick={() => navigate("/historico-doacoes")}
              className="px-5 py-2 bg-gradient-to-r from-blue-500 to-cyan-400 text-white rounded-md font-medium hover:from-blue-600 hover:to-cyan-500 shadow-md transition"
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
