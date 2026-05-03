'use client';

import { useState } from 'react';

const PRODUTOS_MOCK = [
  { id: 1, nome: "INFINITY 2.0 - Central de Vidro", codigo: "AA.56.0001", preco: 189.90, categoria: "Centrais", imagem: "https://instalesoft.com.br/imagens/produtos/CENTRAL%20DE%20VIDRO%20ELETRICO/LINHA%20INFINITY/INFINITY%202.0/AA.56.0001%20-%20INFINITY%202(1).0" },
  { id: 2, nome: "Capa AW52R", codigo: "AA.52.0003", preco: 45.00, categoria: "Acessórios", imagem: "https://instalesoft.com.br/imagens/produtos/CAPA/AA.52.0003%20-%20AW52R.jpg" },
  { id: 3, nome: "Capa AW53", codigo: "AA.54.0001", preco: 42.00, categoria: "Acessórios", imagem: "https://instalesoft.com.br/imagens/produtos/CAPA/AA.54.0001%20-%20AW53.jpg" },
  { id: 4, nome: "Módulo PW DUO", codigo: "AA.26.0011", preco: 115.00, categoria: "Módulos", imagem: "https://instalesoft.com.br/imagens/produtos/CAPA/AA.26.0011%20-%20PW%20DUO.jpg" }
];

export default function AreaExclusiva() {
  // Estados de Autenticação
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [logado, setLogado] = useState(false);
  const [erro, setErro] = useState('');

  // Estados do E-commerce
  const [carrinho, setCarrinho] = useState<any[]>([]);
  const [quantidades, setQuantidades] = useState<{ [key: number]: number }>({ 1: 1, 2: 1, 3: 1, 4: 1 });
  const [carrinhoAberto, setCarrinhoAberto] = useState(false);
  const [menuUsuarioAberto, setMenuUsuarioAberto] = useState(false);

  // Estados de Finalização
  const [statusPedido, setStatusPedido] = useState<'comprando' | 'finalizado'>('comprando');
  const [numeroPedido, setNumeroPedido] = useState('');

  // --- FUNÇÕES DE AÇÃO ---

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Validação exata conforme solicitado
    if (usuario === 'SOFT REPRESENTANTE' && senha === 'soft123') {
      setLogado(true);
      setErro('');
    } else {
      setErro('Usuário ou senha incorretos!');
    }
  };

  const alterarQtdLocal = (id: number, delta: number) => {
    setQuantidades(prev => ({ ...prev, [id]: Math.max(1, (prev[id] || 1) + delta) }));
  };

  const adicionarAoCarrinho = (produto: any) => {
    const qtdParaAdicionar = quantidades[produto.id] || 1;
    setCarrinho(prev => {
      const existe = prev.find(item => item.id === produto.id);
      if (existe) {
        return prev.map(item => item.id === produto.id ? { ...item, qtd: item.qtd + qtdParaAdicionar } : item);
      }
      return [...prev, { ...produto, qtd: qtdParaAdicionar }];
    });
    setCarrinhoAberto(true);
  };

  const finalizarPedido = () => {
    if (carrinho.length === 0) return alert("Seu carrinho está vazio!");
    setNumeroPedido(Math.floor(Math.random() * 90000 + 10000).toString());
    setStatusPedido('finalizado');
    setCarrinhoAberto(false);
  };

  const totalPedido = carrinho.reduce((acc, item) => acc + (item.preco * item.qtd), 0);

  // --- VIEW 1: LOGIN ---
  if (!logado) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-lighterGray2 p-4 font-sans">
        <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-2xl border-t-4 border-orange">
          <h2 className="text-3xl font-extrabold text-orange italic text-center mb-6 uppercase tracking-tighter">SOFT</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[10px] font-black text-gray uppercase mb-1">Usuário</label>
              <input
                type="text"
                className="w-full rounded border border-lightGray p-3 text-black focus:border-orange outline-none transition-all"
                placeholder="SOFT REPRESENTANTE"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-gray uppercase mb-1">Senha</label>
              <input
                type="password"
                className="w-full rounded border border-lightGray p-3 text-black focus:border-orange outline-none transition-all"
                placeholder="••••••••"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
              />
            </div>
            {erro && <p className="text-xs text-red-600 font-bold text-center bg-red-50 p-2 rounded">{erro}</p>}
            <button type="submit" className="w-full rounded bg-orange py-3 font-bold text-white uppercase shadow-lg hover:brightness-110 active:scale-95 transition-all">
              Entrar no Portal
            </button>
          </form>
        </div>
      </main>
    );
  }

  // --- VIEW 2: STATUS DO PEDIDO (PÓS-FECHAMENTO) ---
  if (statusPedido === 'finalizado') {
    return (
      <main className="min-h-screen bg-lighterGray2 p-8 text-black font-sans">
        <div className="max-w-2xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden border border-lightGray">
          <div className="bg-darkGray p-6 text-white text-center">
            <div className="text-orange text-4xl mb-2">✓</div>
            <h1 className="text-2xl font-black italic uppercase">Pedido em Análise</h1>
            <p className="text-lightGray uppercase text-[10px] tracking-[0.2em] mt-1">Nº #{numeroPedido}</p>
          </div>
          <div className="p-8">
            <div className="mb-10">
              <div className="flex justify-between text-[10px] font-black text-darkGray mb-2 uppercase">
                <span className="text-orange">Enviado</span>
                <span className="text-blue">Análise Técnica</span>
                <span className="opacity-30">Faturamento</span>
              </div>
              <div className="w-full bg-lighterGray h-3 rounded-full flex">
                <div className="bg-orange h-full w-1/3"></div>
                <div className="bg-blue h-full w-1/3 animate-pulse"></div>
              </div>
            </div>
            <div className="border-2 border-dashed border-lightGray p-6 rounded bg-white mb-8">
               <div className="flex justify-between border-b pb-4 mb-4">
                  <span className="text-blue font-black italic">SOFT PEDIDOS</span>
                  <span className="text-[10px] text-gray font-bold uppercase">{new Date().toLocaleDateString()}</span>
               </div>
               {carrinho.map((item, i) => (
                 <div key={i} className="flex justify-between text-sm mb-2">
                   <span>{item.qtd}x {item.nome}</span>
                   <span className="font-bold">R$ {(item.preco * item.qtd).toFixed(2)}</span>
                 </div>
               ))}
               <div className="border-t mt-4 pt-4 flex justify-between items-center text-orange font-black text-2xl tracking-tighter">
                  <span>TOTAL:</span>
                  <span>R$ {totalPedido.toFixed(2)}</span>
               </div>
            </div>
            <div className="flex gap-4">
               <button onClick={() => window.print()} className="flex-1 bg-darkGray text-white py-4 rounded-xl font-bold text-xs uppercase shadow-lg">Imprimir PDF</button>
               <button onClick={() => { setStatusPedido('comprando'); setCarrinho([]); }} className="flex-1 border-2 border-orange text-orange py-4 rounded-xl font-bold text-xs uppercase hover:bg-orange hover:text-white transition-all">Novo Pedido</button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // --- VIEW 3: E-COMMERCE (PRINCIPAL) ---
  return (
    <main className="min-h-screen bg-lighterGray2 text-darkGray font-sans relative">

      {/* NAVBAR ESTILO MERCADO LIVRE */}
      <nav className="bg-darkGray text-white sticky top-0 z-50 shadow-md">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <span className="font-black text-orange text-2xl italic tracking-tighter">SOFT</span>

          <div className="flex items-center gap-8">
            {/* MENU USUÁRIO COM DROPDOWN */}
            <div className="relative">
              <button onClick={() => setMenuUsuarioAberto(!menuUsuarioAberto)} className="flex items-center gap-3 text-right group">
                <div className="hidden sm:block">
                  <p className="text-[9px] text-lightGray font-bold uppercase tracking-widest leading-none mb-1 opacity-70">Olá,</p>
                  <p className="text-xs font-black text-orange uppercase tracking-wider leading-none group-hover:underline">{usuario}</p>
                </div>
                <div className="w-8 h-8 bg-orange text-white rounded-full flex items-center justify-center font-black text-xs shadow-md">SR</div>
              </button>

              {menuUsuarioAberto && (
                <div className="absolute right-0 mt-3 w-48 bg-white rounded-lg shadow-2xl border border-lightGray overflow-hidden z-[100] text-black animate-slideDown">
                  <button className="w-full text-left px-5 py-3 text-[10px] font-black hover:bg-lighterGray2 border-b border-lightGray">MEU PERFIL</button>
                  <button className="w-full text-left px-5 py-3 text-[10px] font-black hover:bg-lighterGray2 border-b border-lightGray">MEUS PEDIDOS</button>
                  <button onClick={() => setLogado(false)} className="w-full text-left px-5 py-3 text-[10px] font-black text-orange hover:bg-red-50 italic">SAIR / LOGOUT</button>
                </div>
              )}
            </div>

            <button onClick={() => setCarrinhoAberto(true)} className="relative hover:scale-110 transition-transform">
              <span className="text-2xl">🛒</span>
              {carrinho.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange text-white text-[10px] font-black px-1.5 rounded-full border-2 border-darkGray animate-bounce">
                  {carrinho.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 flex gap-8">
        {/* SIDEBAR LATERAL (Filtros Estilo ML) */}
        <aside className="w-64 shrink-0 hidden lg:block">
          <h2 className="font-black text-lg text-darkGray mb-6 italic uppercase tracking-tighter">Filtros</h2>
          <div className="space-y-8">
            <div>
              <h3 className="font-bold text-xs mb-4 border-l-4 border-orange pl-2 uppercase tracking-widest">Categorias</h3>
              <ul className="text-[11px] space-y-3 font-bold text-gray uppercase">
                <li className="hover:text-orange cursor-pointer transition-colors flex justify-between italic">Centrais <span>(12)</span></li>
                <li className="hover:text-orange cursor-pointer transition-colors flex justify-between italic">Acessórios <span>(45)</span></li>
                <li className="hover:text-orange cursor-pointer transition-colors flex justify-between italic text-orange font-black border-b border-orange/20 pb-1">Módulos <span>(8)</span></li>
              </ul>
            </div>

          </div>
        </aside>

        {/* ÁREA DE PRODUTOS */}
        <div className="flex-grow">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {PRODUTOS_MOCK.map((prod) => (
              <div key={prod.id} className="bg-white rounded-xl border border-lightGray overflow-hidden hover:shadow-2xl hover:border-orange/30 transition-all flex flex-col group">
                <div className="h-52 p-6 flex items-center justify-center bg-white group-hover:scale-105 transition-transform duration-300">
                  <img src={prod.imagem} alt={prod.nome} className="max-h-full object-contain" />
                </div>
                <div className="p-5 border-t border-lighterGray bg-white flex-grow flex flex-col">
                  <span className="text-[10px] font-black text-blue uppercase tracking-tighter">{prod.codigo}</span>
                  <h3 className="font-bold text-xs uppercase mt-1 h-8 text-darkGray leading-tight">{prod.nome}</h3>
                  <p className="text-orange font-black text-2xl mt-3 tracking-tighter italic">R$ {prod.preco.toFixed(2)}</p>

                  <div className="mt-5 flex gap-2">
                    <div className="flex border-2 border-lighterGray rounded-lg bg-lighterGray2 overflow-hidden text-black">
                      <button onClick={() => alterarQtdLocal(prod.id, -1)} className="px-3 hover:bg-orange hover:text-white transition-colors font-black text-sm">-</button>
                      <span className="px-3 py-1 font-black text-xs flex items-center">{quantidades[prod.id]}</span>
                      <button onClick={() => alterarQtdLocal(prod.id, 1)} className="px-3 hover:bg-orange hover:text-white transition-colors font-black text-sm">+</button>
                    </div>
                    <button onClick={() => adicionarAoCarrinho(prod)} className="flex-1 bg-blue text-white py-2 rounded-lg font-black text-[10px] uppercase shadow-md hover:bg-darkGray transition-all">Pedir Agora</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CARRINHO LATERAL (DRAWER) */}
      {carrinhoAberto && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-darkGray/60 backdrop-blur-sm shadow-inner" onClick={() => setCarrinhoAberto(false)} />
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l-[12px] border-orange text-black">
            <div className="p-6 bg-darkGray text-white flex justify-between items-center shadow-lg">
              <h2 className="font-black italic text-lg uppercase tracking-widest">Seu Carrinho</h2>
              <button onClick={() => setCarrinhoAberto(false)} className="bg-orange w-8 h-8 rounded-full font-black text-white hover:scale-110 transition-transform">✕</button>
            </div>

            <div className="flex-grow overflow-y-auto p-6 space-y-5">
              {carrinho.map((item, idx) => (
                <div key={idx} className="flex gap-4 border-b border-lighterGray pb-4 items-center animate-slideDown">
                  <div className="w-16 h-16 bg-lighterGray2 rounded-lg p-2 border border-lightGray">
                    <img src={item.imagem} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-[11px] font-black text-darkGray uppercase leading-tight">{item.nome}</h4>
                    <p className="text-[10px] font-bold text-blue mt-1 uppercase italic">{item.qtd}x R$ {item.preco.toFixed(2)}</p>
                  </div>
                  <p className="font-black text-darkGray italic text-sm">R$ {(item.preco * item.qtd).toFixed(2)}</p>
                </div>
              ))}
            </div>

            <div className="p-8 bg-lighterGray2 border-t border-lightGray shadow-inner">
              <div className="flex justify-between items-center mb-6">
                <span className="font-black text-darkGray uppercase tracking-tighter">Total Geral:</span>
                <span className="text-3xl font-black text-orange italic">R$ {totalPedido.toFixed(2)}</span>
              </div>
              <button onClick={finalizarPedido} className="w-full bg-orange text-white py-5 rounded-xl font-black uppercase shadow-2xl hover:scale-[1.03] transition-transform text-sm tracking-widest active:scale-95">
                Enviar Pedido para Análise
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
