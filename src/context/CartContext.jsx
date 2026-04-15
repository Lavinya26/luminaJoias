import { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [carrinho, setCarrinho] = useState([]);

  function adicionarAoCarrinho(produto) {
    const produtoExistente = carrinho.find(item => item.id === produto.id);
    if (produtoExistente) {
      setCarrinho(carrinho.map(item => 
        item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item
      ));
    } else {
      setCarrinho([...carrinho, { ...produto, quantidade: 1 }]);
    }
    alert(`${produto.nome} foi adicionado ao carrinho! 🛒`);
  }

  // --- NOVA FUNÇÃO PARA REMOVER ---
  function removerDoCarrinho(produtoId) {
    setCarrinho(carrinho.filter(item => item.id !== produtoId));
  }

  return (
    <CartContext.Provider value={{ carrinho, adicionarAoCarrinho, removerDoCarrinho }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}