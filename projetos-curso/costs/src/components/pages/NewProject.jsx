import style from './NewProject.module.css'

import ProjectForm from '../projects/ProjectForm'

function NewProject() {
    return (
        <div className={style.newproject_container}>
            <h1>Criar projeto</h1>
            <p>Crie seus projetos para depois adicionar serviços</p>
            <ProjectForm btnText='Criar Projeto'/>
        </div>
    )
}

export default NewProject