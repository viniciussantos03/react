import { Link } from 'react-router'
import Style from './NavBar.module.css'

function NavBar() {

    return (
        <ul className={Style.lista}>
            <li>
                <Link to='/' className={Style.item}>Home</Link>
            </li>
            <li>
                <Link to='/empresa' className={Style.item}>Empresa</Link>
            </li>
            <li>
                <Link to='/contato' className={Style.item}>Contato</Link>
            </li>
        </ul>
    )

}

export default NavBar