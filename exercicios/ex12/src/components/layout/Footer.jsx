import {FaFacebook, FaInstagram, FaGithub} from 'react-icons/fa'
import Style from './Footer.module.css'

function Footer() {
    return ( 
        <>
            <footer>
                <ul className={Style.lista}>
                    <li><FaFacebook /></li>
                    <li><FaInstagram /></li>
                    <li><FaGithub /></li>
                </ul>
                <p>Meu rodapé</p>
            </footer>
        </>
    )
}

export default Footer