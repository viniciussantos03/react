import Item from './components/Item'

function App() {

  return (
    <>
      <ul>
        <Item marca='Fiat' ano_lancamento={1990}/>
        <Item marca='Ferrari' ano_lancamento={1000}/>
        <Item marca='Uno' ano_lancamento={1980}/>
      </ul>
    </>
  )

}

export default App