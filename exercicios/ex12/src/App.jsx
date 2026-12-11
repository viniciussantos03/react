import {BrowserRouter, Routes, Route} from 'react-router'
import NavBar from './components/layout/NavBar'
import Home from './components/pages/Home'
import Empresa from './components/pages/Empresa'
import Contato from './components/pages/Contato'
import Footer from './components/layout/Footer'

function App() {

  return (
    <>
      <BrowserRouter>
        <NavBar />

        <Routes>

          <Route path='/' element={ <Home /> }/>

          <Route path='/empresa' element={ <Empresa /> }/>
            
          <Route path='/contato' element={ <Contato /> }/>

        </Routes>

        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
