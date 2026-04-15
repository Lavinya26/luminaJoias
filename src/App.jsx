import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// CORREÇÃO: Caminho correto para o arquivo de conexão
import { supabase } from "./lib/supabase"; 

// Importação das Páginas
import Home from "./pages/Home";
import Produtos from "./pages/Produtos";
import Carrinho from "./pages/Carrinho";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Lancamentos from "./pages/Lancamentos";

// Componentes Globais
import Navbar from "./components/Navbar";

// Contexto do Carrinho (Verifique se o caminho está correto no seu projeto)
import { CartProvider } from "./context/CartContext"; 

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verifica sessão inicial no Supabase
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    // Monitora mudanças de autenticação (Login/Logout)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Evita o redirecionamento incorreto antes da checagem da sessão
  if (loading) return null;

  return (
    <CartProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-white">
          
          {/* A Navbar fica fixa em todas as telas */}
          {session && <Navbar />}

          <Routes>
            {/* Rotas de Acesso (Públicas) */}
            <Route 
              path="/login" 
              element={!session ? <Login /> : <Navigate to="/" />} 
            />
            <Route 
              path="/cadastro" 
              element={!session ? <Cadastro /> : <Navigate to="/" />} 
            />

            {/* Rotas Protegidas (Exigem Login) */}
            <Route 
              path="/" 
              element={session ? <Home /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/produtos" 
              element={session ? <Produtos /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/carrinho" 
              element={session ? <Carrinho /> : <Navigate to="/login" />} 
            />
            
            {/* Rota de Lançamentos - Navega na mesma aba */}
            <Route 
              path="/lancamentos" 
              element={session ? <Lancamentos /> : <Navigate to="/login" />} 
            />
          </Routes>
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}