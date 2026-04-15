import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import { useCart } from "../context/CartContext";

export default function Produtos() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Puxa a função de adicionar ao carrinho do nosso Contexto
  const { adicionarAoCarrinho } = useCart();

  // Link da imagem de segurança (caso a internet da escola bloqueie as outras)
  const imagemSegura =
    "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Ring/3D/ring_3d.png";

  useEffect(() => {
    async function carregarProdutos() {
      const { data, error } = await supabase.from("produtos").select("*");

      if (error) {
        console.error("Erro ao buscar produtos:", error.message);
      } else {
        setProdutos(data);
      }
      setLoading(false);
    }

    carregarProdutos();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif text-zinc-800 mb-4 mt-8">
            Nosso Catálogo
          </h2>
          <p className="text-zinc-600 max-w-2xl mx-auto">
            Joias exclusivas desenhadas para momentos inesquecíveis.
          </p>
        </div>

        {loading ? (
          <div className="text-center text-zinc-500 py-12">
            Carregando coleção...
          </div>
        ) : produtos.length === 0 ? (
          <div className="text-center text-zinc-500 py-12">
            Nenhum produto encontrado.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {produtos.map((produto) => (
              <div
                key={produto.id}
                className="bg-white rounded-lg shadow-sm border border-zinc-200 overflow-hidden group hover:shadow-md transition flex flex-col"
              >
                {/* Área da Imagem */}
                <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-zinc-100 flex items-center justify-center">
                  <img
                    src={produto.img_url || imagemSegura}
                    alt={produto.nome}
                    className="w-full h-64 object-cover object-center group-hover:opacity-75 transition"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = imagemSegura;
                      e.target.className =
                        "w-32 h-32 object-contain opacity-50 py-8";
                    }}
                  />
                </div>

                {/* Informações do Produto */}
                <div className="p-4 flex flex-col flex-grow">
                  <h3 className="text-lg font-medium text-zinc-800 mb-1">
                    {produto.nome}
                  </h3>

                  {produto.descricao && (
                    <p className="text-sm text-zinc-500 mb-3 line-clamp-2">
                      {produto.descricao}
                    </p>
                  )}

                  <p className="text-xl font-semibold text-amber-600 mb-4 mt-auto">
                    {new Intl.NumberFormat("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    }).format(produto.preco || 0)}
                  </p>

                  {/* Botão de Adicionar */}
                  <button
                    onClick={() => adicionarAoCarrinho(produto)}
                    className="w-full bg-zinc-800 text-white py-2.5 rounded-md hover:bg-zinc-700 transition font-medium active:scale-95"
                  >
                    Adicionar ao Carrinho
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
