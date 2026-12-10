function SeuNome({ setNome }) {
    return (
        <>
          <p>Nome:</p>
          <input type="text" placeholder="Digite seu nome" onChange={e => setNome(e.target.value)}/>
        </>
    )
}

export default SeuNome