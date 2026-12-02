import { useState } from 'react'
import '../styles/skills.css'

const skillGroups = [
    { name: 'Languages', items: ['Go', 'Rust', 'Python', 'JavaScript', 'SQL', 'Bash'] },
    { name: 'Technologies', items: ['PostgreSQL', 'QUIC', 'FastAPI', 'React', 'TLS/PKI', 'MCP'] },
    { name: 'Infrastructure', items: ['Linux', 'Docker', 'Git', 'Deployment Engineering', 'CI/CD', 'DNS & Networking'] },
    { name: 'Skills', items: ['Technical Leadership', 'Communication', 'Documentation-Oriented Development', 'Distributed Engineering', 'Protocol Design', 'Embedded Systems'], split: true }
]

const desktopPositions = [[175, 175], [425, 365], [685, 175], [1000, 300]]
const compactPositions = [[170, 170], [470, 318], [170, 504], [470, 650]]
const hubRadius = 64
const expandedHubRadius = hubRadius * 1.2
const leafRadius = 38 * 1.1
const orbit = expandedHubRadius + leafRadius + 4 * (124 - expandedHubRadius - leafRadius)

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
    const positions = compact ? compactPositions : desktopPositions
    const viewBox = compact ? '-16 -16 672 852' : '-16 -16 1232 572'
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
