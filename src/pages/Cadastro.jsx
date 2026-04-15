import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function Cadastro() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleCadastro = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
    });

    setLoading(false);

    if (error) {
      alert("Erro no cadastro: " + error.message);
    } else {
      alert("Cadastro realizado! Verifique seu e-mail para confirmar (se configurado) ou faça login.");
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md border border-zinc-200">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-serif text-amber-600 tracking-wider mb-2">CRIAR CONTA</h2>
          <p className="text-zinc-500 text-sm">Junte-se à Lumina Joias</p>
        </div>

        <form onSubmit={handleCadastro} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1">E-mail</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="seu@email.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1">Senha</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-600 text-white py-2 px-4 rounded-md hover:bg-amber-700 transition font-medium disabled:opacity-50"
          >
            {loading ? "Processando..." : "Cadastrar"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-zinc-600">
          <p>Já tem uma conta? <Link to="/login" className="text-amber-600 hover:underline">Entrar</Link></p>
        </div>
      </div>
    </div>
  );
}