import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="header">
      <h1>🛋️ Gerenciador de Produtos</h1>
      <Link to="/">Voltar à lista</Link>
    </header>
  )
}

export default Header
