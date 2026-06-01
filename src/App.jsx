import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import ProdutoCard from './components/ProdutoCard'
import ProdutoPage from './pages/ProdutoPage'
import NovoProdutoPage from './pages/NovoProdutoPage'

// TODO: importar as páginas aqui
// import { ProdutosPage } from './pages/ProdutosPage'
// import { NovoProdutoPage } from './pages/NovoProdutoPage'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<ProdutoPage />} />
        <Route path='/produtos/novo' element={<NovoProdutoPage />} />
        <Route path='/produtos/editar/:id' element={<NovoProdutoPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
