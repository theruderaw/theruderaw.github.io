import '../styles/skills.css'

const skillGroups = [
    { name: 'Languages', items: ['Go', 'Rust', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'Bash'] },
    { name: 'Technologies', items: ['React', 'FastAPI', 'PostgreSQL', 'Docker', 'Git', 'Linux'] },
    { name: 'Infrastructure', items: ['GitHub Pages', 'Docker Compose', 'systemd', 'DNS', 'TLS', 'SMTP'] },
    { name: 'Categories', items: ['Backend', 'Distributed Systems', 'Networking', 'Database Engineering', 'Software Architecture'] }
]

const desktopPositions = [[175, 175], [425, 365], [685, 175], [1000, 300]]
const compactPositions = [[166, 166], [474, 318], [166, 504], [474, 654]]

function labelLines(label) {
    const words = label.split(' ')
    return label.length > 12 && words.length > 1 ? words : [label]
}

function SkillStar({ name, items, position }) {
    const orbit = 124
    const nodes = items.map((item, index) => {
        const angle = -Math.PI / 2 + index * 2 * Math.PI / items.length
        return { item, x: orbit * Math.cos(angle), y: orbit * Math.sin(angle) }
    })

    return (
        <g
            className="skill-star"
            transform={`translate(${position[0]} ${position[1]})`}
            role="img"
            tabIndex={0}
            aria-label={name + ': ' + items.join(', ')}
            onPointerDown={(event) => {
                if (event.pointerType === 'touch') event.currentTarget.focus()
            }}
        >
            <g className="skill-star-spokes" aria-hidden="true">
                {nodes.map(({ item, x, y }) => (
                    <line key={item} x1="0" y1="0" x2={x} y2={y} />
                ))}
                {nodes.map(({ item, x, y }) => {
                    const lines = labelLines(item)
                    return (
                        <g key={item} className="skill-star-leaf" transform={`translate(${x} ${y})`}>
                            <circle r="38" />
                            <text textAnchor="middle">
                                {lines.map((line, index) => (
                                    <tspan key={line} x="0" y={4 + (index - (lines.length - 1) / 2) * 13}>
                                        {line}
                                    </tspan>
                                ))}
                            </text>
                        </g>
                    )
                })}
            </g>
            <g className="skill-star-hub" aria-hidden="true">
                <circle r="64" />
                <text textAnchor="middle" dominantBaseline="central">{name}</text>
            </g>
        </g>
    )
}

function SkillCanvas({ compact = false }) {
    const positions = compact ? compactPositions : desktopPositions
    return (
        <svg
            className={`skills-canvas ${compact ? 'skills-canvas-compact' : 'skills-canvas-wide'}`}
            viewBox={compact ? '0 0 640 820' : '0 0 1200 540'}
            aria-label="Technical skill categories"
            role="group"
        >
            {skillGroups.map((group, index) => (
                <SkillStar key={group.name} {...group} position={positions[index]} />
            ))}
        </svg>
    )
}

export default function Skills() {
    return (
        <section className="page-with-effects skills-page">
            <div className="page-content-wrapper">
                <h1 className="page-header">Technical Skills</h1>
                <div className="skills-diagram">
                    <SkillCanvas />
                    <SkillCanvas compact />
                </div>
            </div>
        </section>
    )
}
