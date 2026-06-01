import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createProduto, getProduto, updateProduto } from "../api/produtoService";

function NovoProdutoPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const editando = Boolean(id)
    const [carregando, setCarregando] = useState(true)

    const [formData, setFormData] = useState(
        {
            nome: '',
            preco: '',
            categoria: '',
            imagemUrl: ''
        }
    )

    useEffect(() => {
        if (!editando) {
            setCarregando(false)
            return
        }

        getProduto(id).then(response => {
            setFormData(response.data)
            setCarregando(false)
        })
    }, [id])

    function handleChange(e) {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    async function handleSubmit(e) {
        e.preventDefault()

        if (editando) {
            await updateProduto(id, formData)
        } else {
            await createProduto(formData)
        }

        navigate("/")
    }

    return (
        <div className="container">
            <div className="page-header">
                <h2>{editando ? 'Editar produto' : 'Novo produto'}</h2>
            </div>

            {carregando ? <p>Carregando...</p> :
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Nome</label>
                        <input name="nome" value={formData.nome} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Preço</label>
                        <input name="preco" type="number" value={formData.preco} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Categoria</label>
                        <select name="categoria" value={formData.categoria} onChange={handleChange} required>
                            <option value="">Selecione...</option>
                            <option value="Eletrônicos">Eletrônicos</option>
                            <option value="Periféricos">Periféricos</option>
                            <option value="Escritório">Escritório</option>
                            <option value="Outros">Outros</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>URL da Imagem</label>
                        <input
                            name="imagemUrl"
                            value={formData.imagemUrl}
                            onChange={handleChange}
                            placeholder="https://..."
                        />
                        {formData.imagemUrl && (
                            <div className="form-image-preview">
                                <img src={formData.imagemUrl} alt="Preview" />
                            </div>
                        )}
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="submit" className="btn btn-primary">
                            {editando ? 'Salvar alterações' : 'Criar produto'}
                        </button>
                        <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>
                            Cancelar
                        </button>
                    </div>
                </form>
            }
        </div>
    )
}

export default NovoProdutoPage;