import styles from './Frase.module.css'

function Frase() {
    return (
        <>
            <p className={styles.Frase}>Minha primeira frase</p>
            <p className={styles.Legal}>EU sou uma pessoa legal?</p>
        </>
    )
}

export default Frase