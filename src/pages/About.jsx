import { Link } from 'react-router-dom'

export default function About() {
    return (
        <section className="page-with-effects">
            <div className="page-content-wrapper">
                <h1 className="page-header">Rudra Sen Mallik</h1>
                <p className="page-header-subtitle">Software Engineer</p>
                <h2 className="page-title">Professional Summary</h2>
                <p>
                    I am a software engineer with a background in Electronics and Communication Engineering. My interests span systems programming, distributed systems, networking, database engineering, and software architecture.
                </p>
                <p>
                    I enjoy understanding how software works at a fundamental level and building systems with an emphasis on correctness, reliability, and simplicity. Outside of my professional work, I explore database internals, network protocols, and self-hosted infrastructure through personal projects.
                </p>

                {/* Clean, semantic button route link */}
                <Link to="/contact" className="say-hi-btn">
                    Say Hi 👋
                </Link>
            </div>
        </section>
    )
}