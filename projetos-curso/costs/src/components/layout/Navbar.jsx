import { Link } from 'react-router'

import Container from './Container'

import logoCost from '../../img/costs_logo.png'

import style from './Navbar.module.css'

function Navbar() {
    return (
        <nav className={style.navbar}>
            <Container>
                <Link to='/'>
                    <img src={logoCost} alt="Cost Logo" />
                </Link>
                <ul className={style.list}>
                    <li className={style.item}>
                        <Link to='/'>Home</Link>
                    </li>
                    <li className={style.item}>
                        <Link to='/projects'>Projetos</Link>
                    </li>
                    <li className={style.item}>
                        <Link to='/company'>Empresa</Link>
                    </li>
                    <li className={style.item}>
                        <Link to='/contact'>Contato</Link>
                    </li>
                </ul>
            </Container>
        </nav>
    )
}

export default Navbar