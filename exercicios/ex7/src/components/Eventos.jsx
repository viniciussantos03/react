function Eventos({numero}) {

    function clicou() {
        console.log(`Você clicou em mim! ${numero}`)
    }

    return(
        <>
          <button onClick={clicou}>Aperte aqui!</button>
        </>
    )
    
}

export default Eventos