import Lista from './components/Lista'

function App() {

  const minhaLista = ['react', 'vue', 'angular']

  return (
    <>
      <h1>Renderização de Listas</h1>
      <Lista itens={minhaLista}/>
      <Lista itens={[]}/>
    </>
  )
}

export default App
