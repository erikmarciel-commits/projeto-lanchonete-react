import { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import Layout from "./componentes/Layout";
import Toast from "./componentes/Toast";
import Cozinha from "./pages/Cozinha";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Carrinho from "./pages/Carrinho";
import Pedido from "./pages/Pedido";

function App() {
  // Dados do cardápio e equipe com temática do Homem-Aranha
  const produtos = [
    {
      id: 1,
      nome: "Spider Burguer",
      preco: 15.9,
      categoria: "Hambúrguer",
      descricao: "Hambúrguer artesanal com queijo cheddar, bacon crocante, molho teia especial no pão brioche vermelho.",
      imagem: "/imagens/xburguer.jpg",
    },
    {
      id: 2,
      nome: "Teia Salada",
      preco: 17.5,
      categoria: "Hambúrguer",
      descricao: "Hambúrguer artesanal com queijo prato, alface crocante, tomate e maionese especial no pão brioche.",
      imagem: "/imagens/xsalada.jpg",
    },
    {
      id: 3,
      nome: "Fanta Uva do Duende",
      preco: 6,
      categoria: "Bebida",
      descricao: "Refrigerante Fanta Uva em lata de 350 ml, tão radiante quanto o Duende Verde. Servido trincando de gelado.",
      imagem: "/imagens/fantauva.jpg",
    },
    {
      id: 4,
      nome: "Coca-Cola Spider",
      preco: 6,
      categoria: "Bebida",
      descricao: "Coca-Cola tradicional em lata de 350 ml, refrescante e perfeita para recarregar o Sentido Aranha.",
      imagem: "/imagens/coca.jpg",
    },
    {
      id: 5,
      nome: "Batata Teia Crocante",
      preco: 10,
      categoria: "Porção",
      descricao: "Porção de batatas fritas douradas no formato teia, preparadas na hora com tempero secreto.",
      imagem: "/imagens/batata.jpg",
    },
    {
      id: 6,
      nome: "Milk Shake Multiverso",
      preco: 12,
      categoria: "Sobremesa",
      descricao: "Milk shake cremoso servido com calda de morango e mirtilo para combinar com o uniforme do Aranha.",
      imagem: "/imagens/milkshake.jpg",
    },
    {
      id: 7,
      nome: "Hot Dog do Bairro",
      preco: 13.5,
      categoria: "Lanche",
      descricao: "Cachorro-quente caprichado do 'Amigão da Vizinhança' com salsicha, molho caseiro e batata palha.",
      imagem: "/imagens/hotdog.jpg",
    },
    {
      id: 8,
      nome: "Suco Radioativo",
      preco: 8,
      categoria: "Bebida",
      descricao: "Suco natural preparado com frutas frescas para dar energia de super-herói sem conservantes.",
      imagem: "/imagens/suco.jpg",
    },
  ];

  const funcionarios = [
    { id: 1, nome: "Peter Parker", cargo: "Líder de Operações", fotoUrl: "/imagens/ceo.png" },
    { id: 2, nome: "Ned Leeds", cargo: "Mestre dos Pedidos", fotoUrl: "/imagens/chef.png" },
    { id: 3, nome: "Miles Morales", cargo: "Entregador Teia Express", fotoUrl: "/imagens/atendente.png" },
  ];

  const navigate = useNavigate();

  const [quantidadeCarrinho, setQuantidadeCarrinho] = useState(0);
  const [carrinho, setCarrinho] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [toastMensagem, setToastMensagem] = useState("");

  function adicionarCarrinho(nome, preco, categoria, imagem, quantidade) {
    setQuantidadeCarrinho((prev) => prev + quantidade);

    setCarrinho((prev) => {
      const produtoExistente = prev.find((item) => item.nome === nome);

      if (produtoExistente) {
        return prev.map((item) =>
          item.nome === nome
            ? { ...item, quantidade: item.quantidade + quantidade }
            : item
        );
      }

      return [...prev, { nome, preco, categoria, imagem, quantidade }];
    });

    setToastMensagem(`🕷️ ${quantidade}x ${nome} pego na teia do carrinho!`);
  }

  function limparCarrinho() {
    setCarrinho([]);
    setQuantidadeCarrinho(0);
  }

  function removerItem(nome) {
    const itemRemovido = carrinho.find((item) => item.nome === nome);

    setCarrinho((prev) => prev.filter((item) => item.nome !== nome));

    if (itemRemovido) {
      setQuantidadeCarrinho((prev) => prev - itemRemovido.quantidade);
    }
  }

  function aumentarQuantidade(nome) {
    setCarrinho((prev) =>
      prev.map((item) =>
        item.nome === nome ? { ...item, quantidade: item.quantidade + 1 } : item
      )
    );

    setQuantidadeCarrinho((prev) => prev + 1);
  }

  function diminuirQuantidade(nome) {
    const item = carrinho.find((item) => item.nome === nome);

    if (!item || item.quantidade === 1) return;

    setCarrinho((prev) =>
      prev.map((item) =>
        item.nome === nome ? { ...item, quantidade: item.quantidade - 1 } : item
      )
    );

    setQuantidadeCarrinho((prev) => prev - 1);
  }

  const totalCarrinho = carrinho.reduce(
    (total, item) => total + item.preco * item.quantidade,
    0
  );

  function finalizarCompra(dadosEntrega = {}) {
    if (carrinho.length === 0) {
      setToastMensagem("Seu carrinho está vazio.");
      return;
    }

    const subtotalPedido = totalCarrinho;
    const taxaEntrega = subtotalPedido > 0 ? 6.5 : 0;
    const totalPedido = subtotalPedido + taxaEntrega;

    const novoPedido = {
      numero: Math.floor(Math.random() * 9000) + 1000,
      produtos: carrinho,
      subtotal: subtotalPedido,
      taxaEntrega,
      total: totalPedido,
      endereco: dadosEntrega.endereco || "Nova York / QG Aranha",
      numeroEndereco: dadosEntrega.numeroEndereco || "S/N",
      formaPagamento: dadosEntrega.formaPagamento || "Dinheiro",
      status: "Pedido Recebido na Central Aranha",
    };

    setPedidos((prev) => [...prev, novoPedido]);
    setToastMensagem("🕸️ Pedido enviado com sucesso via Teia Express!");
    navigate("/pedido");
  }

  return (
    <>
      <Toast
        message={toastMensagem}
        visible={Boolean(toastMensagem)}
        onClose={() => setToastMensagem("")}
      />

      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          element={<Layout quantidadeCarrinho={quantidadeCarrinho} />}
        >
          <Route
            path="/home"
            element={
              <Home
                produtos={produtos}
                funcionarios={funcionarios}
                adicionarCarrinho={adicionarCarrinho}
              />
            }
          />

          <Route
            path="/carrinho"
            element={
              <Carrinho
                carrinho={carrinho}
                total={totalCarrinho}
                limparCarrinho={limparCarrinho}
                finalizarCompra={finalizarCompra}
                removerItem={removerItem}
                aumentarQuantidade={aumentarQuantidade}
                diminuirQuantidade={diminuirQuantidade}
              />
            }
          />

          <Route
            path="/pedido"
            element={
              <Pedido
                pedido={pedidos[pedidos.length - 1]}
                limparCarrinho={limparCarrinho}
                voltar={() => navigate("/home")}
              />
            }
          />
        </Route>

        <Route path="/cozinha" element={<Cozinha pedidos={pedidos} />} />
      </Routes>
    </>
  );
}

export default App;