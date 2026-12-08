import { useState } from 'react'

function Condicional() {

    const[email, setEmail] = useState()
    const[userEmail, setUserEmail] = useState()

    function enviarEmail(e) {
        e.preventDefault()
        setUserEmail(email)
    }

    function limparEmail() {
        setUserEmail('')
    }

    return(
        <>
          <label htmlFor="email">E-mail</label>
          <input type="email" name="email" id="email" placeholder="Digite seu E-mail" onChange={(e) => setEmail(e.target.value)}/>
          <button onClick={enviarEmail}>Enviar</button>

          {userEmail && (

            <>
                <p>seu E-mail é {userEmail}</p>
                <button onClick={limparEmail}>Limpar email</button>
            </>

            )
        }
        </>
    )
}

export default Condicional