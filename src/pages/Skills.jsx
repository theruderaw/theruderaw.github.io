import '../styles/skills.css'

const skillGroups = [
    {
        name: 'Languages',
        items: ['Go', 'Rust', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'Bash'],
        position: 'top'
    },
    {
        name: 'Technologies',
        items: ['React', 'FastAPI', 'PostgreSQL', 'Docker', 'Git', 'Linux'],
        position: 'right'
    },
    {
        name: 'Infrastructure',
        items: ['GitHub Pages', 'Docker Compose', 'systemd', 'DNS', 'TLS', 'SMTP'],
        position: 'bottom'
    },
    {
        name: 'Categories',
        items: ['Backend', 'Distributed Systems', 'Networking', 'Database Engineering', 'Software Architecture'],
        position: 'left'
    }
]

export default function Skills() {
    return (
        <section className="page-with-effects skills-page">
            <div className="page-content-wrapper">
                <h1 className="page-header">Technical Skills</h1>
                <p className="skills-intro">
                    A high-level view of the tools, systems, and engineering areas I work with.
                </p>
                <div className="skills-shell">
                    <div className="skills-diagram">
                        <div className="skills-hub">Software Engineer</div>
                        {skillGroups.map((group) => (
                            <section
                                key={group.name}
                                className={`skills-node skills-node-${group.position}`}
                            >
                                <h2>{group.name}</h2>
                                <ul className="skills-tags">
                                    {group.items.map((item) => (
                                        <li key={item} className="skill-tag">{item}</li>
                                    ))}
                                </ul>
                            </section>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
