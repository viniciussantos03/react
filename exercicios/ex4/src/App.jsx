import HelloWorld from './components/HelloWorld'
import SayMyName from './components/SayMyName'
import Pessoa from './components/Pessoa'

function App() {
  return (
    <>
        <HelloWorld />
        <SayMyName nome = 'Vinicius'/>
        <SayMyName nome = 'Vitórias'/>
        <SayMyName nome = 'Bernardo'/>
        <Pessoa nome = 'Victor' idade = '18' profissao = 'Programador' foto = 'https://static.zerochan.net/Ulquiorra.Schiffer.full.178854.jpg'/>
    </>
  )
}

export default App
