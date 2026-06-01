import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProdutos, deleteProduto } from "../api/produtoService";
import ProdutoCard from "../components/ProdutoCard";

function ProdutoPage() {
    const [produtos, setProdutos] = useState([])
    const [carregando, setCarregando] = useState(true)
    const navigate = useNavigate()

    async function carregarProdutos() {
        try {
            const response = await getProdutos()
            setProdutos(response.data)
        } catch (err) {
            console.error('Erro ao carregar produtos', err)
        } finally {
            setCarregando(false)
        }
    }

    async function handleDelete(id) {
        if (!confirm('Deseja remover o produto?')) return
        await deleteProduto(id)
        carregarProdutos()
    }

    useEffect(() => {
        carregarProdutos()
    }, [])

    return (
        <div className="container">
            <div className="page-header">
                <h2>Produtos</h2>
                <button className="btn btn-primary" onClick={() => navigate('/produtos/novo')}>
                    + Novo produto
                </button>
            </div>

            {carregando && <p>Carregando...</p>}

            {!carregando && produtos.length === 0 && (
                <p>Nenhum produto cadastrado.</p>
            )}

            {produtos.map(produto => (
                <ProdutoCard
                    key={produto.id}
                    produto={produto}
                    onDelete={handleDelete}
                />
            ))}       
         </div>
    )
}

export default ProdutoPage;