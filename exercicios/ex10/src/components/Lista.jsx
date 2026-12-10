function Lista({ itens }) {
    return (
        <>
        <h2>Itens da lista:</h2>
        { itens.length > 0 ? (
            itens.map((item, index) => (
                <h3 key={index}>{item}</h3>
            ))) : (
                <h3>Não possui itens na lista.</h3>
            )}
        </>
    )
}

export default Lista