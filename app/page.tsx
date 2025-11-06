'use client'

import { useState, useEffect } from 'react'

interface Project {
  id: string
  name: string
  description: string
  status: 'active' | 'completed' | 'pending' | 'on-hold'
  startDate: string
  deadline: string
  progress: number
  team: string
}

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    status: 'pending' as Project['status'],
    startDate: '',
    deadline: '',
    progress: 0,
    team: ''
  })

  useEffect(() => {
    const savedProjects = localStorage.getItem('projects')
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects))
    } else {
      const sampleProjects: Project[] = [
        {
          id: '1',
          name: 'Website Redesign',
          description: 'Complete overhaul of the company website with modern UI/UX',
          status: 'active',
          startDate: '2024-01-15',
          deadline: '2024-03-30',
          progress: 65,
          team: 'Design Team'
        },
        {
          id: '2',
          name: 'Mobile App Development',
          description: 'Native iOS and Android app for customer engagement',
          status: 'active',
          startDate: '2024-02-01',
          deadline: '2024-06-15',
          progress: 40,
          team: 'Mobile Team'
        },
        {
          id: '3',
          name: 'Database Migration',
          description: 'Migrate legacy database to cloud infrastructure',
          status: 'completed',
          startDate: '2023-11-01',
          deadline: '2024-01-31',
          progress: 100,
          team: 'Backend Team'
        },
        {
          id: '4',
          name: 'Marketing Campaign',
          description: 'Q2 digital marketing campaign across all platforms',
          status: 'pending',
          startDate: '2024-04-01',
          deadline: '2024-06-30',
          progress: 15,
          team: 'Marketing Team'
        },
        {
          id: '5',
          name: 'API Development',
          description: 'RESTful API for third-party integrations',
          status: 'on-hold',
          startDate: '2024-01-10',
          deadline: '2024-05-20',
          progress: 30,
          team: 'Backend Team'
        }
      ]
      setProjects(sampleProjects)
      localStorage.setItem('projects', JSON.stringify(sampleProjects))
    }
  }, [])

  const saveProjects = (updatedProjects: Project[]) => {
    setProjects(updatedProjects)
    localStorage.setItem('projects', JSON.stringify(updatedProjects))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newProject: Project = {
      id: Date.now().toString(),
      ...formData
    }
    saveProjects([...projects, newProject])
    setFormData({
      name: '',
      description: '',
      status: 'pending',
      startDate: '',
      deadline: '',
      progress: 0,
      team: ''
    })
    setShowForm(false)
  }

  const handleDelete = (id: string) => {
    saveProjects(projects.filter(p => p.id !== id))
  }

  const stats = {
    total: projects.length,
    active: projects.filter(p => p.status === 'active').length,
    completed: projects.filter(p => p.status === 'completed').length,
    pending: projects.filter(p => p.status === 'pending').length
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Project Tracker Dashboard</h1>
        <p>Manage and monitor all your projects in one place</p>
      </header>

      <div className="stats-grid">
        <div className="stat-card total">
          <h3>Total Projects</h3>
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">All projects</div>
        </div>
        <div className="stat-card active">
          <h3>Active</h3>
          <div className="stat-value">{stats.active}</div>
          <div className="stat-label">In progress</div>
        </div>
        <div className="stat-card completed">
          <h3>Completed</h3>
          <div className="stat-value">{stats.completed}</div>
          <div className="stat-label">Finished</div>
        </div>
        <div className="stat-card pending">
          <h3>Pending</h3>
          <div className="stat-value">{stats.pending}</div>
          <div className="stat-label">Not started</div>
        </div>
      </div>

      <section className="projects-section">
        <h2>Projects</h2>

        <button
          className="add-project-btn"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '- Cancel' : '+ Add New Project'}
        </button>

        {showForm && (
          <form className="project-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Project Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Enter project name"
                />
              </div>
              <div className="form-group">
                <label>Team</label>
                <input
                  type="text"
                  required
                  value={formData.team}
                  onChange={(e) => setFormData({...formData, team: e.target.value})}
                  placeholder="Team name"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                required
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Project description"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value as Project['status']})}
                >
                  <option value="pending">Pending</option>
                  <option value="active">Active</option>
                  <option value="on-hold">On Hold</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div className="form-group">
                <label>Progress (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  required
                  value={formData.progress}
                  onChange={(e) => setFormData({...formData, progress: parseInt(e.target.value)})}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Start Date</label>
                <input
                  type="date"
                  required
                  value={formData.startDate}
                  onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Deadline</label>
                <input
                  type="date"
                  required
                  value={formData.deadline}
                  onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                />
              </div>
            </div>

            <div className="form-buttons">
              <button type="submit" className="submit-btn">Create Project</button>
              <button type="button" className="cancel-btn" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        )}

        {projects.length === 0 ? (
          <div className="empty-state">
            <h3>No projects yet</h3>
            <p>Click the button above to create your first project</p>
          </div>
        ) : (
          <div className="projects-grid">
            {projects.map((project) => (
              <div key={project.id} className={`project-card status-${project.status}`}>
                <div className="project-header">
                  <div>
                    <h3>{project.name}</h3>
                    <span className={`project-status ${project.status}`}>
                      {project.status.replace('-', ' ')}
                    </span>
                  </div>
                </div>

                <p>{project.description}</p>

                <div className="project-progress">
                  <div className="progress-label">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{width: `${project.progress}%`}}
                    />
                  </div>
                </div>

                <div className="project-meta">
                  <span>👥 {project.team}</span>
                  <span>📅 {new Date(project.deadline).toLocaleDateString()}</span>
                </div>

                <div className="project-actions">
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(project.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
