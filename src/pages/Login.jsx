import { useState } from "react";
import { supabase } from "../lib/supabase"; // Caminho conforme sua estrutura
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
    if (error) alert("Erro ao entrar: " + error.message);
    setLoading(false);
  };

  // FUNÇÃO PARA RECUPERAÇÃO DE SENHA
  const handleResetPassword = async () => {
    if (!email) {
      alert("Por favor, digite seu e-mail primeiro no campo acima.");
      return;
    }
    
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + "/reset-password",
    });

    if (error) {
      alert("Erro: " + error.message);
    } else {
      alert("E-mail de recuperação enviado! Verifique sua caixa de entrada.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 px-4">
      <div className="bg-white p-8 rounded-lg shadow-sm border border-zinc-100 w-full max-w-md">
        <h2 className="text-2xl font-serif text-[#e87c1e] text-center mb-2">LUMINA JOIAS</h2>
        <p className="text-zinc-500 text-center text-sm mb-8">Acesse sua conta para continuar</p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1">E-mail</label>
            <input
              type="email"
              className="w-full px-4 py-2 border border-zinc-200 rounded-md focus:ring-2 focus:ring-[#e87c1e] outline-none"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-zinc-700">Senha</label>
              {/* OPÇÃO ESQUECEU SENHA */}
              <button 
                type="button"
                onClick={handleResetPassword}
                className="text-xs text-[#e87c1e] hover:underline"
              >
                Esqueceu a senha?
              </button>
            </div>
            <input
              type="password"
              className="w-full px-4 py-2 border border-zinc-200 rounded-md focus:ring-2 focus:ring-[#e87c1e] outline-none"
              placeholder="********"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#e87c1e] text-white py-3 rounded-md font-medium hover:bg-[#d66a15] transition-all shadow-md"
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-zinc-600">
          Ainda não tem uma conta?{" "}
          <Link to="/cadastro" className="text-[#e87c1e] font-semibold hover:underline">
            Cadastre-se
          </Link>
        </p>
      </div>
    </div>
  );
}