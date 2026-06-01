import { useNavigate } from "react-router-dom"

function ProdutoCard({ produto, onDelete }) {
    const navigate = useNavigate()

    return (
        <div className="card">
            <div className="card-image">
                {produto.imagemUrl ? (<img src={produto.imagemUrl} />) : (<div className="card-image-placeholder">📦</div>
                )}
            </div>

            <div className="card-info">
                <h3>{produto.nome}</h3>
                <p>{produto.categoria} - R$ {Number(produto.preco).toFixed(2)}</p>
            </div>

            <div className="card-actions">
                <button className="btn btn-secondary" onClick={() => navigate(`/produtos/editar/${produto.id}`)}>
                    Editar
                </button>
                <button className="btn btn-danger" onClick={() => onDelete(produto.id)}>
                    Remover
                </button>
            </div>
        </div>
    )
}

export default ProdutoCard