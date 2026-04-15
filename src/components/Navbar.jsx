import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase"; // Caminho corrigido conforme sua estrutura
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { carrinho } = useCart();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-zinc-100 px-6 py-4 flex justify-between items-center shadow-sm">
      {/* LOGO */}
      <Link to="/" className="text-2xl font-serif font-bold text-zinc-900 tracking-widest">
        LUMINA
      </Link>

      {/* LINKS DE NAVEGAÇÃO - TODOS EM LARANJA */}
      <div className="hidden md:flex items-center space-x-8">
        <Link 
          to="/" 
          className="text-[#e87c1e] hover:text-[#d66a15] transition-colors font-semibold"
        >
          Início
        </Link>
        
        <Link 
          to="/produtos" 
          className="text-[#e87c1e] hover:text-[#d66a15] transition-colors font-semibold"
        >
          Catálogo
        </Link>

        <Link 
          to="/lancamentos" 
          className="text-[#e87c1e] hover:text-[#d66a15] transition-colors font-semibold"
        >
          Lançamentos
        </Link>
      </div>

      {/* AÇÕES (CARRINHO E SAIR) */}
      <div className="flex items-center space-x-6">
        <Link to="/carrinho" className="relative group text-zinc-600 hover:text-[#e87c1e] transition-colors">
          <span className="text-xl">🛒</span>
          {carrinho.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-[#e87c1e] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
              {carrinho.length}
            </span>
          )}
        </Link>

        <button 
          onClick={handleLogout}
          className="bg-[#e87c1e] text-white px-5 py-2 rounded-md hover:bg-[#d66a15] transition-all text-sm font-medium shadow-sm"
        >
          Sair
        </button>
      </div>
    </nav>
  );
}