import {BrowserRouter, Routes, Route} from 'react-router'

import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

import Home from './components/pages/Home'
import Projects from './components/pages/Projects'
import Company from './components/pages/Company'
import Contact from './components/pages/Contact'
import NewProject from './components/pages/NewProject'
import Project from './components/pages/Project'

import Container from './components/layout/Container'

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path='/' element={<Container customClass='min-height'><Home /></Container>} />

        <Route path='/projects' element={<Container customClass='min-height'><Projects /></Container>} />

        <Route path='/company' element={<Container customClass='min-height'><Company /></Container>} />

        <Route path='/newproject' element={<Container customClass='min-height'><NewProject /></Container>} />

        <Route path='/contact' element={<Container customClass='min-height'><Contact /></Container>} />

        <Route path='/project/:id' element={<Container customClass='min-height'><Project /></Container>} />

    </Routes>

    <Footer />
    </BrowserRouter>
  )
}

export default App
