import { useState } from "react"

function Form() {

    function enviarDados(e) {
        e.preventDefault()
        console.log(`Usuário ${name} foi cadastrado com a senha ${password}`)
        console.log('Enviou!')

    }

    const[name, setName] = useState()
    const[password, setPassword] = useState()

    return(
        <>
          <form onSubmit={enviarDados}> 
            <div>
                <label htmlFor="name">nome:</label>
                <input 
                type="text" name="name" id="name"  placeholder="Escreva seu nome"
                onChange={(e) => setName(e.target.value)}
                />
            </div>
            <div>
                <label htmlFor="password">senha:</label>
                <input 
                type="password" name="password" id="password" 
                onChange={(e) => setPassword(e.target.value)}
                />
            </div>
            <div>
                <input type="submit" value="Enviar"/>
            </div>
          </form>
        </>
    )
}

export default Form