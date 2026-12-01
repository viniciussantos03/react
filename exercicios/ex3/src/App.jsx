import HelloWorld from './components/HelloWorld'

function App() {
  const nome = 'Vinícius'
  const novoNome = nome.toUpperCase()
  const img = 'https://artpoin.com/wp-content/uploads/2023/12/artpoin-imagens-de-jesus11.png'

  function soma(a, b) {
    return a + b
  }
  
  return (
    <>
        <h2>Modificando o vite</h2>
        <p>Olá, meu nome é {novoNome}</p>
        <p>soma: {soma(2, 10)}</p>
        <img src={img} alt="Minha Imagem" />

        <HelloWorld />
    </>
  )
}

export default App
