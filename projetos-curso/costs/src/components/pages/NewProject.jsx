import { useNavigate } from 'react-router'

import style from './NewProject.module.css'

import ProjectForm from '../projects/ProjectForm'

function NewProject() {

    const navigate = useNavigate()

    function createPost(project) {
    
        // initialize cost and services

        project.cost  = 0
        project.services = []

        fetch('http://localhost:3000/projects', {
            method: 'POST',
            headers: {
                'Content-type': 'application/json',
            },
            body: JSON.stringify(project)
        })
        .then((resp) => resp.json())
        .then((data) => {
            console.log(data)
            navigate('/projects', {
                state:{message: 'Projeto criado com sucesso!' 
                }
            })
        })
        .catch((err) => {
            console.log(err)
        })

    }

    return (
        <div className={style.newproject_container}>
            <h1>Criar projeto</h1>
            <p>Crie seus projetos para depois adicionar serviços</p>
            <ProjectForm handleSubmit={createPost} btnText='Criar Projeto'/>
        </div>
    )
}

export default NewProject