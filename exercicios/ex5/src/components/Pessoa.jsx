function Pessoa({foto, nome, idade, profissao}) {
    return(
        <>
            <img src={foto} alt={nome} />
            <h2>Meu nome é, {nome}</h2>
            <p>Tenho {idade} anos</p>
            <p>Sou um {profissao}</p>
        </>
    )
}

export default Pessoa