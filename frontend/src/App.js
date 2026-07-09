import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';




function App() {
    const [projects, setProjects] = useState([]);
    const [newProject, setNewProject] = useState({
        name: '',
        description: '',
        comunidade: '',
        ajuda: ''
    });
    
    {/*Navbar*/}
    const [currentSection, setCurrentSection] = useState('home');

    {/*Editar*/}
    const [editProject, setEditProject] = useState({
        name: '',
        description: '',
        comunidade: '',
        ajuda: ''
    });
    const [editingProject, setEditingProject] = useState(null);
    const [editEnabled, setEditEnabled] = useState(false);

    const [selectedProject, setSelectedProject] = useState(null);

    {/*Filtro*/}
    const [searchTerm, setSearchTerm] = useState('');
    const [communityFilter, setCommunityFilter] = useState('');
    const [helpFilter, setHelpFilter] = useState('');
    const [sortOrder, setSortOrder] = useState('az');
    const communities = [
            ...new Set(
                projects.map(project => project.comunidade)
            )
        ];
    const helpTypes = [
            ...new Set(
                projects.map(project => project.ajuda)
            )
        ];

    const filteredProjects = projects
        .filter(project => {
            const matchesName =
                project.name?.toLowerCase().includes(
                    searchTerm.toLowerCase()
                );

            const matchesCommunity =
                communityFilter === '' ||
                project.comunidade === communityFilter;

            const matchesHelp =
                helpFilter === '' ||
                project.ajuda === helpFilter;

            return (
                matchesName &&
                matchesCommunity &&
                matchesHelp
            );
        })
        .sort((a, b) => {
            if (sortOrder === 'recent') {
                return b._id.localeCompare(a._id);
            }

            if (sortOrder === 'oldest') {
                return a._id.localeCompare(b._id);
            }

            return 0;
        });

    {/*Paginador*/}
    const [currentPage, setCurrentPage] = useState(1);

    const itemsPerPage = 14;

    const totalPages = Math.ceil(
        filteredProjects.length / itemsPerPage
    );

    const startIndex = (currentPage - 1) * itemsPerPage;

    const currentProjects = filteredProjects.slice(
        startIndex,
        startIndex + itemsPerPage
    );



    // Função para buscar projetos do backend
    useEffect(() => {
        axios
            .get('http://localhost:5000/projects')
            .then(response => setProjects(response.data))
            .catch(error =>
                console.error('Erro ao buscar projetos:', error)
            );
    }, []);

    // Função para lidar com mudanças nos campos de formulário
    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setNewProject(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    // Função para adicionar um novo projeto
    const handleAddProject = () => {
        axios
            .post('http://localhost:5000/projects', newProject)
            .then(response => {
                setProjects([
                    ...projects,
                    {
                        ...newProject,
                        _id: response.data
                    }
                ]);

                setNewProject({
                    name: '',
                    description: '',
                    comunidade: '',
                    ajuda: ''
                });

                scrollToSection('projectList');
            })
            .catch(error =>
                console.error('Erro ao adicionar projeto:', error)
            );
    };

    // Função para deletar um projeto
    const handleDeleteProject = (projectId) => {
        axios
            .delete(`http://localhost:5000/projects/${projectId}`)
            .then(() => {
                setProjects(
                    projects.filter(
                        project => project._id !== projectId
                    )
                );
            })
            .catch(error =>
                console.error('Erro ao deletar projeto:', error)
            );
    };

    // Função para iniciar a edição de um projeto
    const handleEditProject = (project) => {
        setSelectedProject(project._id);
        
        setEditingProject(project._id);

        setEditProject({
            name: project.name,
            description: project.description,
            comunidade: project.comunidade,
            ajuda: project.ajuda
        });

        scrollToSection(`updateProject_${project._id}`);
    };

    const handleEditInputChange = (e) => {
        const { name, value } = e.target;

        setEditProject(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Função para atualizar um projeto existente
    const handleUpdateProject = () => {
        axios
            .put(
                `http://localhost:5000/projects/${editingProject}`,
                editProject
            )
            .then(() => {
                setProjects(
                    projects.map(project =>
                        project._id === editingProject
                            ? { ...project, ...editProject }
                            : project
                    )
                );

                setEditingProject(null);

                setNewProject({
                    name: '',
                    description: ''
                });
            })
            .catch(error =>
                console.error('Erro ao atualizar projeto:', error)
            );
    };

    // Função para rolar a tela para uma seção específica
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);

        if (element) {
            element.scrollIntoView({
                behavior: 'smooth'
            });
        }
    };

    return (
        <div className='App'>

            {/* Menu superior */}
            <header
                className="header"
            >
                <div className='logo' onClick={() => setCurrentSection('home')}>
                    <h3>ORGANIZAÇÃO</h3>
                    <h3>DE ASSISTÊNCIA SOCIAL</h3>
                </div>

                <div 
                    style={{
                    backgroundColor: 'white',
                    height: '75px',
                    width: '1.5px'
                        }}>
                </div>

                <div className="menu-links">
                    <h3 className='item-menu' onClick={() => setCurrentSection('home')}>
                        Home
                    </h3>

                    <h3 className='item-menu' onClick={() => setCurrentSection('projects')}>
                        Projetos Sociais
                    </h3>

                    <h3 className='item-menu' onClick={() => setCurrentSection('contact')}>
                        Canais de Contato
                    </h3>
                </div>

            </header>

            <main>
                {/* Seções do site */}
                {currentSection === 'home' && (
                    <section style={{display: 'flex', justifyContent: 'center', flexDirection: 'column', alignItems: 'center'}}>
                        <h1 style={{color: 'black', marginTop: '50px', fontWeight:'bold'}}>BEM-VINDO À ORGANIZAÇÃO DE ASSISTÊNCIA SOCIAL</h1>
                        <h3>Juntos construindo um futuro mais solidário e inclusivo.</h3>
                        <div style={{display: 'flex',gap: '20px', flexDirection: 'row', marginTop: '30px'}}>
                            <img src='https://www.indaiatuba.sp.gov.br/comunicacao/imprensa/noticias/mini_paroquia-sao-joao-paulo-ii-(campo-bonito).jpeg'></img>
                            <img src='https://s2.glbimg.com/Xee9d9GCtfQb4UQORKrXtiJ0hT8=/s.glbimg.com/jo/g1/f/original/2015/10/10/comunidade.jpg'></img>
                        </div>
                        <a onClick={() => setCurrentSection('projects')}><h3 style={{marginTop: '50px', fontWeight:'bold'}}>CONFIRA TODOS OS NOSSOS PROJETOS SOCIAIS</h3></a>
                    </section>
                )}

                {currentSection === 'projects' && (
                <section>
                    <section className="menus">        
                    {/* Lista de Projetos */}
                    <section id="projectList">
                        <div className='header-lista'>
                            <h3>Nome Do Projeto:</h3>
                            <h3>Comunidade Carente:</h3>
                            <h3>Forma De Ajuda:</h3>
                        </div>

                        {projects.length === 0 ? (
                            <p>Nenhum projeto foi adicionado ainda.</p>
                        ) : (
                            <>
                                <ul>
                                    {currentProjects.map((project, index) => (
                                        <li  
                                            key={project._id}

                                        >
                                            <p
                                                className={`item-lista ${
                                                    selectedProject === project._id
                                                        ? 'selected-project'
                                                        : ''
                                                }`}
                                                onClick={() => handleEditProject(project)}
                                            >
                                                <strong>{project.name}</strong>{' '}
                                                
                                                <br />
                                                -
                                                <strong>{project.comunidade}</strong>{' '}
                                                <br />
                                                -
                                                <strong>{project.ajuda}</strong>{' '}
                                                <br />
                                            </p>

                                        </li>
                                    ))}
                                </ul>

                                {/*<div style={{ marginTop: '20px' }}>
                                    <button
                                        onClick={() =>
                                            setCurrentPage((prev) => prev - 1)
                                        }
                                        disabled={currentPage === 1}
                                    >
                                        Anterior
                                    </button>

                                    <span style={{ margin: '0 10px' }}>
                                        Página {currentPage} de {totalPages}
                                    </span>

                                    <button
                                        onClick={() =>
                                            setCurrentPage((prev) => prev + 1)
                                        }
                                        disabled={currentPage === totalPages}
                                    >
                                        Próxima
                                    </button>
                                </div>

                                <div style={{ marginTop: '10px' }}>
                                    {Array.from(
                                        { length: totalPages },
                                        (_, i) => (
                                            <button
                                                key={i + 1}
                                                onClick={() =>
                                                    setCurrentPage(i + 1)
                                                }
                                                style={{
                                                    margin: '0 5px',
                                                    fontWeight:
                                                        currentPage === i + 1
                                                            ? 'bold'
                                                            : 'normal',
                                                }}
                                            >
                                                {i + 1}
                                            </button>
                                        )
                                    )}
                                </div>*/}
                            </>
                        )}
                        </section>
                    
                    <section>

                        {/* Adicionar Novo Projeto */}
                        <section
                            id="addProject"
                            className='corpo-menu'
                        >
                            <h2 className='header-menu'>Adicionar Novo Projeto</h2>
                            <div style={{display: 'flex', flexDirection: 'row', color: 'white', gap: '25px', margin: '15px'}}>
                                <div style={{display: 'flex', flexDirection: 'column', color: 'white'}}>
                                    Nome Do Projeto:
                                    <input
                                        type="text"
                                        name="name"
                                        value={newProject.name}
                                        onChange={handleInputChange}
                                        placeholder="Nome do Projeto"
                                    />
                                    </div>
                                    
                                    <div style={{display: 'flex', flexDirection: 'column', color: 'white'}}>
                                    Comunidade Carente: 
                                    <input
                                        type="text"
                                        name="comunidade"
                                        value={newProject.comunidade}
                                        onChange={handleInputChange}
                                        placeholder="Comunidade Carente"
                                    />
                                    </div>

                                    <div style={{display: 'flex', flexDirection: 'column', color: 'white'}}>
                                    Forma De Ajuda:
                                    <input
                                        type="text"
                                        name="ajuda"
                                        value={newProject.ajuda}
                                        onChange={handleInputChange}
                                        placeholder="Forma de Ajuda"
                                    />
                                    </div>
                            </div>

                            <br />
                            <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center'}}>
                                <div style={{display: 'flex', flexDirection: 'column', color: 'white', margin: '10px'}}>
                                    
                                    <textarea
                                        className='description'
                                        type="text"
                                        name="description"
                                        value={newProject.description}
                                        onChange={handleInputChange}
                                        placeholder="Descrição do Projeto"
                                    />

                                </div>
                                <button style={{backgroundColor: '#2B883F', color: 'white', border: '#1E5D2C solid 3px', left: '0px'}} className='btn-form' onClick={handleAddProject}>
                                    ENVIAR
                                </button>
                            </div>
                        </section>
                        
                        {/* Atualizar Projeto*/}
                        <section
                            id={`updateProject_${projects[0]?._id}`}
                            className='corpo-menu'
                        >
                            <div className='header-menu'>
                                <h2>Detalhes Do Projeto</h2>
                                <div className='slider-editor'>
                                    <h3>Edição</h3>
                                    <label className="switch">
                                        <input
                                            type="checkbox"
                                            checked={editEnabled}
                                            onChange={() => setEditEnabled(!editEnabled)}
                                        />
                                        <span className="slider"></span>
                                    </label>
                                </div>
                            </div>
                            <div style={{display: 'flex', flexDirection: 'row', color: 'white', gap: '25px', margin: '15px'}}>
                                <div style={{display: 'flex', flexDirection: 'column', color: 'white'}}>
                                    Nome Do Projeto:
                                    <input
                                        type="text"
                                        name="name"
                                        value={editProject.name}
                                        onChange={handleEditInputChange}
                                        disabled={!editEnabled}
                                        placeholder="Nome do Projeto"
                                    />
                                </div>

                                <div style={{display: 'flex', flexDirection: 'column', color: 'white'}}>
                                    Comunidade Carente: 
                                    <input
                                        type="text"
                                        name="comunidade"
                                        value={editProject.comunidade}
                                        onChange={handleEditInputChange}
                                        disabled={!editEnabled}
                                        placeholder="Comunidade Carente"
                                    />
                                    </div>

                                <div style={{display: 'flex', flexDirection: 'column', color: 'white'}}>
                                    Forma De Ajuda:
                                    <input
                                        type="text"
                                        name="ajuda"
                                        value={editProject.ajuda}
                                        onChange={handleEditInputChange}
                                        disabled={!editEnabled}
                                        placeholder="Forma de Ajuda"
                                    />
                                </div>
                            </div>

                            
                            <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center'}}>
                                <div style={{display: 'flex', flexDirection: 'column', color: 'white', margin: '10px'}}>
                                    Descrição:
                                    <textarea
                                        className='description'
                                        type="text"
                                        name="description"
                                        value={editProject.description}
                                        onChange={handleEditInputChange}
                                        disabled={!editEnabled}
                                        placeholder="Descrição do Projeto"
                                    />
                                </div>
                                <button
                                    className='btn-form'
                                    onClick={handleUpdateProject}
                                    disabled={!editEnabled}
                                    style={{
                                        backgroundColor: '#e8e6e6',
                                    }}
                                >
                                    ATUALIZAR
                                </button>
                                <button
                                    className='btn-form'
                                    onClick={() => handleDeleteProject(editingProject)}
                                    disabled={!editEnabled}
                                    style={{
                                        marginLeft: '10px',
                                        backgroundColor: '#C41515',
                                        color: 'white'
                                    }}
                                >
                                    DELETAR
                                </button>
                                
                            </div>

                            
                        </section>
                    </section>
                    </section>
                    </section>
                )}

                {currentSection === 'contact' && (
                    <section style={{margin: '10px'}}>
                        <h1>Canais de Contato</h1>
                        <h3>Seguem abaixo os nossos canais de contato oficiais:</h3>
                        <p>Email: <a>assistenciasocial@org.com.br</a></p>
                        <p>Telefone: +55 (21) 3345-3260</p>
                    </section>
                )}

            </main>

            {/* Menu Inferior */}
            <footer className='footer'>
                {currentSection === 'projects' && (    
                    <section>
                        <div style={{marginTop: '10px', display: 'flex', alignItems: 'center', justifyContent: 'space-evenly', gap: '10px', paddingRight: '10px'}}>
                            <div style={{ marginLeft: '0',marginTop: '0px', display: 'flex', alignItems: 'center', width: '1000px', justifyContent: 'center'}}>
                                <button
                                    className='bnt-page'
                                    onClick={() =>
                                        setCurrentPage((prev) => prev - 1)
                                    }
                                    disabled={currentPage === 1}
                                >
                                    ←
                                </button>

                                <div>
                                    {Array.from(
                                        { length: totalPages },
                                        (_, i) => (
                                            <button
                                                className='bnt-page'
                                                key={i + 1}
                                                onClick={() =>
                                                    setCurrentPage(i + 1)
                                                }
                                                style={{
                                                    margin: '0 5px',
                                                    backgroundColor:
                                                        currentPage === i + 1
                                                            ? '#5C5C5C'
                                                            : '#363636',
                                                }}
                                            >
                                                {i + 1}
                                            </button>
                                        )
                                    )}
                                </div>
                                
                                <button
                                    className='bnt-page'
                                    onClick={() =>
                                        setCurrentPage((prev) => prev + 1)
                                    }
                                    disabled={currentPage === totalPages}
                                >
                                    →
                                </button>
                            </div>

                            <div
                                style={{
                                    display: 'flex',
                                    gap: '15px',
                                    marginBottom: '0px'
                                }}
                            >
                                <input
                                    type="text"
                                    placeholder="Buscar projeto..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />

                                <select
                                    value={communityFilter}
                                    onChange={(e) =>
                                        setCommunityFilter(e.target.value)
                                    }
                                >

                                    <option value="">Todas as comunidades</option>

                                    {communities.map((community) => (
                                        <option
                                            key={community}
                                            value={community}
                                        >
                                            {community}
                                        </option>
                                    ))}
                                </select>

                                <select
                                    value={helpFilter}
                                    onChange={(e) =>
                                        setHelpFilter(e.target.value)
                                    }
                                >
                                    <option value="">Todas as formas de ajuda</option>

                                    {helpTypes.map((help) => (
                                        <option
                                            key={help}
                                            value={help}
                                        >
                                            {help}
                                        </option>
                                    ))}
                                </select>

                                <select
                                    value={sortOrder}
                                    onChange={(e) => setSortOrder(e.target.value)}
                                >
                                    <option value="recent">Mais recentes</option>
                                    <option value="oldest">Mais antigos</option>
                                </select>
                            </div>

                        </div>

                        {/*<div style={{ marginTop: '10px' }}>
                            {Array.from(
                                { length: totalPages },
                                (_, i) => (
                                    <button
                                        key={i + 1}
                                        onClick={() =>
                                            setCurrentPage(i + 1)
                                        }
                                        style={{
                                            margin: '0 5px',
                                            fontWeight:
                                                currentPage === i + 1
                                                    ? 'bold'
                                                    : 'normal',
                                        }}
                                    >
                                        {i + 1}
                                    </button>
                                )
                            )}
                        </div>*/}

                    </section>
                )}

            </footer>

        </div>
    );
}

export default App;