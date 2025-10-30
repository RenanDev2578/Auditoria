import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaEdit,
  FaSave,
  FaArrowLeft,
} from "react-icons/fa";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const PerfilDoador = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    cidade: "",
    estado: "",
    cpf: "",
    dataNascimento: "",
  });

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("userData"));
    if (storedUser) {
      setFormData(storedUser);
    } else {
      alert("Nenhum usuário encontrado. Faça login novamente.");
      navigate("/login");
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    localStorage.setItem("userData", JSON.stringify(formData));
    setIsEditing(false);
    alert("Perfil atualizado com sucesso!");
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-blue-100 via-cyan-50 to-white">
      {/* Cabeçalho */}
      <header className="backdrop-blur-md bg-white/80 border-b border-cyan-100 shadow-md">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-cyan-600 hover:text-blue-600 transition"
          >
            <FaArrowLeft className="text-2xl" />
          </button>
          <h1 className="text-2xl font-bold text-sky-900">Meu Perfil</h1>
        </div>
      </header>

      {/* Conteúdo principal */}
      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Cabeçalho do perfil */}
        <div className="bg-white/80 backdrop-blur-lg border border-cyan-100 rounded-xl shadow-xl p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center shadow-md">
                <FaUser className="text-white text-5xl" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-sky-900">
                  {formData.nome || "Usuário"}
                </h2>
                <p className="text-gray-600">Doador desde 2025</p>
                <p className="text-sm text-gray-500 mt-1">
                  Membro Premium • 8 doações realizadas
                </p>
              </div>
            </div>
            <button
              onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg text-white font-medium transition-all ${
                isEditing
                  ? "bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                  : "bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
              }`}
            >
              {isEditing ? (
                <>
                  <FaSave />
                  <span>Salvar</span>
                </>
              ) : (
                <>
                  <FaEdit />
                  <span>Editar</span>
                </>
              )}
            </button>
          </div>

          {/* Estatísticas */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
            <div className="text-center">
              <p className="text-2xl font-bold text-cyan-600">R$ 2.450</p>
              <p className="text-gray-600 text-sm">Total Doado</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-sky-600">8</p>
              <p className="text-gray-600 text-sm">Doações</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-emerald-600">156</p>
              <p className="text-gray-600 text-sm">Pessoas Impactadas</p>
            </div>
          </div>
        </div>

        {/* Informações pessoais */}
        <div className="bg-white/80 backdrop-blur-lg border border-cyan-100 rounded-xl shadow-xl p-8 mb-8">
          <h3 className="text-xl font-bold text-sky-900 mb-6">
            Informações Pessoais
          </h3>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { name: "nome", label: "Nome Completo", icon: <FaUser /> },
                { name: "email", label: "E-mail", icon: <FaEnvelope /> },
                { name: "telefone", label: "Telefone", icon: <FaPhone /> },
                { name: "cpf", label: "CPF" },
                { name: "cidade", label: "Cidade", icon: <FaMapMarkerAlt /> },
                { name: "estado", label: "Estado" },
              ].map((field, i) => (
                <div key={i}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {field.label}
                  </label>
                  <div className="relative">
                    {field.icon && (
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-500">
                        {field.icon}
                      </span>
                    )}
                    <input
                      type="text"
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className={`w-full ${
                        field.icon ? "pl-10" : "pl-4"
                      } pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-400 disabled:bg-gray-100`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Data de Nascimento
              </label>
              <input
                type="date"
                name="dataNascimento"
                value={formData.dataNascimento}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-400 disabled:bg-gray-100"
              />
            </div>
          </form>
        </div>

        {/* Preferências */}
        <div className="bg-white/80 backdrop-blur-lg border border-cyan-100 rounded-xl shadow-xl p-8">
          <h3 className="text-xl font-bold text-sky-900 mb-6">Preferências</h3>
          <div className="space-y-4">
            {[
              "Receber notificações de novas doações",
              "Receber atualizações de impacto social",
            ].map((text, i) => (
              <label
                key={i}
                className="flex items-center gap-3 cursor-pointer text-gray-700"
              >
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 text-cyan-600 focus:ring-cyan-400 rounded"
                />
                <span>{text}</span>
              </label>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default PerfilDoador;
