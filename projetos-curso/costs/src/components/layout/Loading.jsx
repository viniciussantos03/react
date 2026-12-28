import style from './Loading.module.css'

import img from '../../img/loading.svg'

function Loading() {

    return (
        <div className={style.loader_container}>
            <img className={style.loder} src={img} alt="Loading" />
        </div>
    )

}

export default Loading