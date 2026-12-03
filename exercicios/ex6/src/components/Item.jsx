function Item({
    marca = 'Ainda falta algo',
    ano_lancamento = 0
}) {
    return(
        <>
          <li>{marca} - {ano_lancamento}</li>
        </>
    )
}

export default Item