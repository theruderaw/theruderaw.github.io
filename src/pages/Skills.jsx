import { useState } from 'react'
import '../styles/skills.css'

const skillGroups = [
    { name: 'Languages', items: ['Go', 'Rust', 'Python', 'JavaScript', 'SQL', 'Bash'] },
    { name: 'Technologies', items: ['PostgreSQL', 'QUIC', 'FastAPI', 'React', 'TLS/PKI', 'MCP'] },
    { name: 'Infrastructure', items: ['Linux', 'Docker', 'Git', 'Deployment Engineering', 'CI/CD', 'DNS & Networking'] },
    { name: 'Skills', items: ['Technical Leadership', 'Communication', 'Documentation-Oriented Development', 'Distributed Engineering', 'Protocol Design', 'Embedded Systems'], split: true }
]

const hubRadius = 64 * 1.1 * 1.1
const expandedHubRadius = hubRadius * 1.2
const leafRadius = 38 * 1.1 * 1.1 * 1.1
const orbit = expandedHubRadius + leafRadius + 21.6

function staggeredPositions(compact) {
    const width = compact ? 704 : 1264
    const height = compact ? 884 : 604
    const reach = orbit + leafRadius + 8
    const minX = -32 + reach
    const maxX = -32 + width - reach
    const minY = -32 + reach
    const maxY = -32 + height - reach
    const steps = compact
        ? [[0, 0], [1, 1 / 3], [0, 2 / 3], [1, 1]]
        : [[0, 0], [1 / 3, 1], [2 / 3, 0], [1, 1]]
    return steps.map(([x, y]) => [minX + x * (maxX - minX), minY + y * (maxY - minY)])
}

function labelLines(label) {
    if (label === 'Documentation-Oriented Development') return ['Documentation', 'Oriented', 'Development']
    const words = label.split(' ')
    return label.length > 12 && words.length > 1 ? words : [label]
}

function Hub({ name, expanded = false, split = false }) {
    if (expanded && split) {
        const r = expandedHubRadius
        return (
            <>
                <path className="skill-half skill-soft" d={`M 0 -${r} A ${r} ${r} 0 0 0 0 ${r} Z`} />
                <path className="skill-half skill-hard" d={`M 0 -${r} A ${r} ${r} 0 0 1 0 ${r} Z`} />
                <text x={-r / 2} textAnchor="middle" dominantBaseline="central" fontSize="14"><tspan x={-r / 2} dy="-0.5em">Soft</tspan><tspan x={-r / 2} dy="1.2em">Skills</tspan></text>
                <text x={r / 2} textAnchor="middle" dominantBaseline="central" fontSize="14"><tspan x={r / 2} dy="-0.5em">Hard</tspan><tspan x={r / 2} dy="1.2em">Skills</tspan></text>
            </>
        )
    }
    return (
        <>
            <circle r={expanded ? expandedHubRadius : hubRadius} />
            <text textAnchor="middle" dominantBaseline="central"
                style={{ fontSize: expanded ? 19.2 : 16 }}>{name}</text>
        </>
    )
}

function ExpandedStar({ name, items, position, split = false }) {
    const nodes = items.map((item, index) => {
        const angle = split
            ? (index < 3 ? 120 + index * 60 : -60 + (index - 3) * 60) * Math.PI / 180
            : -Math.PI / 2 + index * 2 * Math.PI / items.length
        const kind = split ? (index < 3 ? 'skill-soft' : 'skill-hard') : ''
        return { item, kind, x: orbit * Math.cos(angle), y: orbit * Math.sin(angle) }
    })
    return (
        <g transform={`translate(${position[0]} ${position[1]})`}>
            <g className="skill-star-spokes">
                {nodes.map(({ item, kind, x, y }) => (
                    <line key={item} className={kind} x1="0" y1="0" x2={x} y2={y} />
                ))}
                {nodes.map(({ item, kind, x, y }) => {
                    const lines = labelLines(item)
                    return (
                        <g key={item} className={`skill-star-leaf ${kind}`} transform={`translate(${x} ${y})`}>
                            <circle r={leafRadius} />
                            <text textAnchor="middle">
                                {lines.map((line, index) => (
                                    <tspan key={line} x="0" y={4.4 + (index - (lines.length - 1) / 2) * 14.3} style={line.length > 11 ? { fontSize: 10 } : undefined}>{line}</tspan>
                                ))}
                            </text>
                        </g>
                    )
                })}
            </g>
            <g className="skill-star-hub skill-star-hub-expanded">
                <Hub name={name} expanded split={split} />
            </g>
        </g>
    )
}

function SkillCanvas({ compact = false }) {
    const positions = staggeredPositions(compact)
    const viewBox = compact ? '-32 -32 704 884' : '-32 -32 1264 604'
    const [hovered, setHovered] = useState(null)
    const [focused, setFocused] = useState(null)
    const active = hovered ?? focused
    return (
        <div className={`skills-canvas ${compact ? 'skills-canvas-compact' : 'skills-canvas-wide'}`}>
            <svg className="skills-base-layer" viewBox={viewBox} role="group" aria-label="Technical skill categories">
                {skillGroups.map((group, index) => (
                    <g key={group.name}
                        className="skill-star-hub"
                        transform={`translate(${positions[index][0]} ${positions[index][1]})`}
                        tabIndex={0}
                        role="img"
                        aria-label={group.split ? 'Skills: soft skills — ' + group.items.slice(0, 3).join(', ') + '; hard skills — ' + group.items.slice(3).join(', ') : group.name + ': ' + group.items.join(', ')}
                        onPointerEnter={(event) => {
                            if (event.pointerType !== 'touch') setHovered(index)
                        }}
                        onPointerLeave={() => setHovered(null)}
                        onFocus={(event) => {
                            if (event.currentTarget.matches(':focus-visible')) setFocused(index)
                        }}
                        onBlur={() => setFocused(null)}
                        onPointerDown={(event) => {
                            if (event.pointerType === 'touch') {
                                event.currentTarget.focus()
                                setFocused(index)
                            }
                        }}
                    >
                        <Hub name={group.name} />
                        <circle className="skill-star-hit" r={active === index ? expandedHubRadius : hubRadius} />
                    </g>
                ))}
            </svg>
            <svg className="skills-active-layer" viewBox={viewBox} aria-hidden="true">
                {active !== null && (
                    <ExpandedStar key={active} {...skillGroups[active]} position={positions[active]} />
                )}
            </svg>
        </div>
    )
}

function SkillsOverview() {
    const [active, setActive] = useState(0)
    const group = skillGroups[active]
    return (
        <div className="skills-overview">
            <div className="skills-overview-hubs" role="group" aria-label="Skill categories">
                {skillGroups.map((skillGroup, index) => (
                    <button key={skillGroup.name} type="button" aria-pressed={active === index}
                        onPointerEnter={(event) => {
                            if (event.pointerType !== 'touch') setActive(index)
                        }}
                        onFocus={() => setActive(index)}
                        onClick={() => setActive(index)}>
                        {skillGroup.name}
                    </button>
                ))}
            </div>
            <section className="skills-overview-detail" aria-live="polite" aria-label={group.name}>
                <h2>{group.name}</h2>
                {group.split ? (
                    <div className="skills-overview-split">
                        <div>
                            <h3 className="skill-soft">Soft skills</h3>
                            <ul>{group.items.slice(0, 3).map((item) => <li key={item}>{item}</li>)}</ul>
                        </div>
                        <div>
                            <h3 className="skill-hard">Hard skills</h3>
                            <ul>{group.items.slice(3).map((item) => <li key={item}>{item}</li>)}</ul>
                        </div>
                    </div>
                ) : (
                    <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
                )}
            </section>
        </div>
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
                <SkillsOverview />
            </div>
        </section>
    )
}
