import '../styles/projects.css'

export default function Projects() {
    return (
        <section className="page-with-effects">
            <div className="page-content-wrapper">
                <h1 className="page-header">Projects</h1>

                <div className="projects-grid">
                    {/* Active project */}
                    <div className="project-card">
                        <div className="project-card-header">
                            <h2 className="project-title-text">
                                <a href="https://github.com/theruderaw/EmberDB" target="_blank" rel="noopener noreferrer">EmberDB</a>
                            </h2>
                            <span className="project-badge">Active Project</span>
                        </div>
                        <p className="project-desc">
                            Building a Redis-like key-value database in Rust to explore storage, network protocols, and reliable server behavior.
                        </p>
                        <ul className="project-bullets">
                            <li>Implemented binary key-value storage with key expiration and atomic integer counters.</li>
                            <li>Added a versioned TCP protocol, snapshot persistence, and isolated integration tests.</li>
                        </ul>
                        <div className="tech-chips">
                            <span>Rust</span>
                            <span>TCP</span>
                            <span>Persistence</span>
                            <span>Concurrency</span>
                        </div>
                    </div>

                    {/* Planned project */}
                    <div className="project-card">
                        <div className="project-card-header">
                            <h2 className="project-title-text">
                                <a href="https://github.com/theruderaw/kartr" target="_blank" rel="noopener noreferrer">Kartr</a>
                            </h2>
                            <span className="project-badge">Planned Project</span>
                        </div>
                        <p className="project-desc">
                            A planned self-hosted, model-independent execution platform in Python, designed to build on EmberDB. Orchestration is one intended use case.
                        </p>
                        <ul className="project-bullets">
                            <li>Exploring explicit operation definitions and application-enforced permissions.</li>
                            <li>Planned persistent state and auditable execution, with separation of skills, documentation and execution.</li>
                        </ul>
                        <div className="tech-chips">
                            <span>Python</span>
                            <span>Orchestration</span>
                            <span>Self-hosted</span>
                        </div>
                    </div>

                    {/* Capstone project */}
                    <div className="project-card">
                        <div className="project-card-header">
                            <h2 className="project-title-text">
                                <a href="https://github.com/theruderaw/Safety-and-Health-Monitoring-Helmet-for-Industrial-Workers" target="_blank" rel="noopener noreferrer">Safety Monitoring Helmet</a>
                            </h2>
                            <span className="project-badge">Capstone Project</span>
                        </div>
                        <p className="project-date">Completed Jun 2026</p>
                        <p className="project-desc">
                            Developed an IoT-enabled safety helmet featuring real-time heart rate monitoring, fall detection, and RFID-based user authentication.
                        </p>
                        <ul className="project-bullets">
                            <li>Built server architecture using <strong>FastAPI</strong> and <strong>PostgreSQL</strong>, implementing <strong>WebSockets</strong>.</li>
                            <li>Designed a responsive monitoring dashboard using <strong>ReactJS</strong> and <strong>Tailwind CSS</strong>.</li>
                        </ul>
                        <div className="tech-chips">
                            <span>IoT</span>
                            <span>FastAPI</span>
                            <span>WebSockets</span>
                            <span>ReactJS</span>
                            <span>Tailwind CSS</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
