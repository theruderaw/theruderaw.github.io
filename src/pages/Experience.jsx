import { useState } from 'react'
import '../styles/experience.css'

const roles = [
    {
        company: '366Pi',
        title: 'Software Engineer',
        dates: 'Sep 2026 – Present',
        highlights: [
            'Design and improve software systems with a focus on reliability, clear interfaces, and maintainability.',
            'Manage application data and database workflows to support consistent, dependable behavior.',
            'Support development and deployment workflows through testing, automation, and operational improvements.'
        ]
    },
    {
        company: 'CodeMischief Coding Solutions',
        title: 'Backend Developer Intern',
        dates: 'Feb 2024 – Jun 2024',
        highlights: [
            'Built FastAPI and PostgreSQL backends for CRM and ERP workflows.',
            'Implemented SMTP workflows and dynamic PDF generation.',
            'Optimized reporting queries for client analysis.'
        ]
    }
]

export default function Experience() {
    const [selectedRole, setSelectedRole] = useState(0)
    const role = roles[selectedRole]

    return (
        <section className="experience-page">
            <h1 className="page-header">Professional Experience</h1>
            <div className="experience-switcher" aria-label="Experience roles">
                {roles.map(({ company }, index) => (
                    <button
                        key={company}
                        type="button"
                        aria-pressed={selectedRole === index}
                        onMouseEnter={() => setSelectedRole(index)}
                        onFocus={() => setSelectedRole(index)}
                        onTouchStart={() => setSelectedRole(index)}
                    >
                        {company}
                    </button>
                ))}
            </div>
            <article className="experience-card">
                <h2 className="page-title">{role.title}</h2>
                <span className="date">{role.dates}</span>
                <p className="company">{role.company}</p>
                <ul>
                    {role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
            </article>
        </section>
    )
}
