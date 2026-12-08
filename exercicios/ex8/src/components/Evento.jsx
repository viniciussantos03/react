import Button from './Button'

function Eventos() {

    function primeiroBotao() {
        console.log(`Você clicou em mim!`)
    }

    function segundoBotao() {
        console.log('Agora clicou em mim!')
    }

    return(
        <>
          <Button event={primeiroBotao} text='Primeiro botão' />

          <Button event={segundoBotao} text='Segundo botão' />
        </>
    )
    
}

export default Eventos