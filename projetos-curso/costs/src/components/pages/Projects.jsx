import { useLocation } from 'react-router'

import { useState } from 'react'
import { useEffect } from 'react'

import styles from './Projects.module.css'

import Message from "../layout/Message"
import Container from '../layout/Container'
import LinkButton from '../layout/LinkButton'
import ProjectCard from '../projects/ProjectCard'
import Loading from '../layout/Loading'

function Projects() {

    const[projects, setProjects] = useState([])
    const[removerLoading, setRemoveLoading] = useState(false)
    const[projectMessage, setProjectMessage] = useState('')

    const location = useLocation()
    let message = ''

    if(location.state) {
        message = location.state.message
    }

    useEffect(() => {

       setTimeout(() => {
        fetch('http://localhost:3000/projects', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        })
        .then((resp) => resp.json())
        .then((data) => {
            setProjects(data)
            setRemoveLoading(true)
        })
        .catch((err) => console.log(err))
       }, 300)

    }, [])

    function removeProject(id) {

        fetch(`http://localhost:3000/projects/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
        })
        .then((resp) => resp.json())
        .then(() => {
            setProjects(projects.filter((project) => project.id !== id))
            setProjectMessage('Projeto removido com sucesso!')
        })
        .catch(err => console.log(err))

    }
    
    return (
        <div className={styles.project_container}>
            <div className={styles.title_container}>
                <h1>Projetos</h1>
                <LinkButton to='/newproject' text='Criar projeto' />
            </div>

            {message && <Message type='success' msg={message}/>}
            {projectMessage && <Message type='success' msg={projectMessage}/>}

            <Container customClass='Start '>
                { projects.length > 0 && (
                    projects.map((project) => (
                        <ProjectCard 
                        id={project.id}
                        name={project.name}
                        budget={project.budget}
                        category={project.category?.name}
                        key={project.id}
                        handleRemove={removeProject}
                        />
                    ))
                )}
            </Container>

            {!removerLoading && <Loading />}
            {removerLoading && projects.length === 0 && (
                <p>Você ainda não tem projetos cadastrados!</p>
            )}
        </div>
    )
}

export default Projects