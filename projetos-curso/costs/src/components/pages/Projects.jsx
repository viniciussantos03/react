import { useLocation } from 'react-router'

import { useState } from 'react'
import { useEffect } from 'react'

import styles from './Projects.module.css'

import Message from "../layout/Message"
import Container from '../layout/Container'
import LinkButton from '../layout/LinkButton'
import ProjectCard from '../projects/ProjectCard'

function Projects() {

    const[projects, setProjects] = useState([])

    const location = useLocation()
    let message = ''

    if(location.state) {
        message = location.state.message
    }

    useEffect(() => {

        fetch('http://localhost:3000/projects', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        })
        .then((resp) => resp.json())
        .then((data) => {
            setProjects(data)
        })
        .catch((err) => console.log(err))

    }, [])
    
    return (
        <div className={styles.project_container}>
            <div className={styles.title_container}>
                <h1>Projetos</h1>
                <LinkButton to='/newproject' text='Criar projeto' />
            </div>

            {message && <Message type='success' msg={message}/>}
            <Container customClass='Start '>
                { projects.length > 0 && (
                    projects.map((project) => (
                        <ProjectCard 
                        id={project.id}
                        name={project.name}
                        budget={project.budget}
                        category={project.category?.name}
                        key={project.id}
                        />
                    ))
                )}
            </Container>
        </div>
    )
}

export default Projects