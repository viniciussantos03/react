import style from './Project.module.css'

import { Form, useParams } from 'react-router'
import { useEffect, useState } from 'react'
import Loading from '../layout/Loading'
import Container from '../layout/Container'
import Message from '../layout/Message'

import ProjectForm from '../projects/ProjectForm'

function Project() {
 
    const{ id } = useParams()

    const[project, setProject] = useState([])
    const[showProjectForm, setShowProjectForm] = useState(false)
    const[showServiceForm, setShowServiceForm] = useState(false)
    const[message, setMessage] = useState()
    const[type, setType] = useState()

    useEffect(() => {

       setTimeout(() => {

        fetch(`http://localhost:3000/projects/${id}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        })
        .then((resp) => resp.json())
        .then((data) => {
            setProject(data)
        })
        .catch(err => console.log(err))

       }, 500) 

    }, [id])

    function toggleProjectForm() {

        setShowProjectForm(!showProjectForm)

    }

    function toggleServiceForm() {

        setShowServiceForm(!showProjectForm)

    }

    function editPost(project) {
        setMessage('')
        if(project.budget < project.cost) {
            setMessage('O orçamento não pode ser menor que o custo do projeto')
            setType('error')
            return false
        }

        fetch(`http://localhost:3000/projects/${project.id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json', 
            },
            body: JSON.stringify(project),
        })
        .then((resp) => resp.json())
        .then((data) => {
            setProject(data)
            setShowProjectForm(false)
            setMessage('Projeto atualizado')
            setType('success')
            
        })
        .catch(err => console.log(err))
    }

    return ( 
        <>
          { project.name ? (

            <div className={style.project_details}>
                <Container  customClass='column'>
                    {message && <Message type={type} msg={message} />}
                    <div className={style.details_container}>
                        <h1>Projeto: {project.name}</h1>
                        <button className={style.btn} onClick={toggleProjectForm}>
                            {!showProjectForm ? 'Editar projeto' : 'Fechar'}
                        </button>
                        {!showProjectForm ? (
                            <div className={style.project_info}>
                                <p>
                                    <span>Categoria: </span> {project.category.name}
                                </p>
                                <p>
                                    <span>Total de Orçamento: </span> R${project.budget}
                                </p>
                                <p>
                                    <span>Total Utilizado: </span> R${project.cost}
                                </p>
                            </div>
                        ) : (
                            <div className={style.project_info}>
                                <ProjectForm handleSubmit={editPost} btnText='Concluir edição' projectData={project}/>
                            </div>
                        )}
                    </div>
                    <div className={style.service_form_container}>
                            <h2>Adicione um serviço:</h2>
                            <button className={style.btn} onClick={toggleServiceForm}>
                            {!showServiceForm ? 'Adicionar serviço' : 'Fechar'}
                        </button>
                        <div className={style.project_info}>
                            {showServiceForm && <div>Formulário de serviço</div>}
                        </div>
                        </div>
                        <h2>Serviços</h2>
                        <div style={{ textAlign: 'left', width: '100%' }}>
                            <p>Itens de serviços</p>
                        </div>
                </Container>
            </div>

          ) : (
            <Loading />
          )
          }
        </>
    )

}

export default Project