export default function ProjectCard({ project, index }) {
  return <article className="project-card">
    {project.preview && (
      <div className="project-preview">
        <img
          src={project.preview}
          alt={project.previewAlt || `Screenshot of ${project.title}`}
          loading="lazy"
          decoding="async"
        />
      </div>
    )}
    <div className="project-top"><span className="project-number">0{index + 1}</span><span className="project-category">{project.category}</span></div>
    <h3>{project.title}</h3>
    <p>{project.description}</p>
    <div className="tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
    <div className="project-links">
      {project.repo ? <a href={project.repo} target="_blank" rel="noreferrer">Source code ↗</a> : <span className="pending">Repository to be added</span>}
      {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live demo ↗</a>}
    </div>
  </article>
}
