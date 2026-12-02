import '../styles/skills.css'

const skillGroups = [
    { name: 'Languages', items: ['Go', 'Rust', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'Bash'] },
    { name: 'Technologies', items: ['React', 'FastAPI', 'PostgreSQL', 'Docker', 'Git', 'Linux'] },
    { name: 'Infrastructure', items: ['GitHub Pages', 'Docker Compose', 'systemd', 'DNS', 'TLS', 'SMTP'] },
    { name: 'Categories', items: ['Backend', 'Distributed Systems', 'Networking', 'Database Engineering', 'Software Architecture'] }
]

const center = { x: 220, y: 150 }

function labelLines(label) {
    if (label.length <= 16) return [label]
    const words = label.split(' ')
    return words.length > 1 ? [words[0], words.slice(1).join(' ')] : [label]
}

function SkillStar({ name, items }) {
    const nodes = items.map((item, index) => {
        const angle = -Math.PI / 2 + index * 2 * Math.PI / items.length
        return {
            item,
            x: center.x + 158 * Math.cos(angle),
            y: center.y + 116 * Math.sin(angle)
        }
    })

    return (
        <svg
            className="skill-star"
            viewBox="0 0 440 300"
            tabIndex={0}
            role="img"
            aria-label={name + ': ' + items.join(', ')}
        >
            <g className="skill-star-spokes" aria-hidden="true">
                {nodes.map(({ item, x, y }) => (
                    <line key={item} x1={center.x} y1={center.y} x2={x} y2={y} />
                ))}
                {nodes.map(({ item, x, y }) => {
                    const lines = labelLines(item)
                    return (
                        <g key={item} className="skill-star-leaf" transform={`translate(${x} ${y})`}>
                            <rect x="-57" y="-21" width="114" height="42" rx="9" />
                            <text textAnchor="middle">
                                {lines.map((line, index) => (
                                    <tspan key={line} x="0" y={4 + (index - (lines.length - 1) / 2) * 14}>
                                        {line}
                                    </tspan>
                                ))}
                            </text>
                        </g>
                    )
                })}
            </g>
            <g className="skill-star-hub" transform={`translate(${center.x} ${center.y})`} aria-hidden="true">
                <rect x="-71" y="-28" width="142" height="56" rx="28" />
                <text textAnchor="middle" dominantBaseline="central">{name}</text>
            </g>
        </svg>
    )
}

export default function Skills() {
    return (
        <section className="page-with-effects skills-page">
            <div className="page-content-wrapper">
                <h1 className="page-header">Technical Skills</h1>
                <div className="skills-diagram">
                    {skillGroups.map((group) => (
                        <SkillStar key={group.name} {...group} />
                    ))}
                </div>
            </div>
        </section>
    )
}
