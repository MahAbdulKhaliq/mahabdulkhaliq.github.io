import { useLayoutEffect, useRef, useState } from 'react'
import { projects, projectsNote } from '../../content/projects.js'
import Section from '../../components/Section/Section.jsx'
import Photo from '../../components/Photo/Photo.jsx'
import ExternalLink from '../../components/ExternalLink/ExternalLink.jsx'
import Fold from '../../components/Fold/Fold.jsx'
import './Projects.css'

// Everything a search can match: the name, tags, summary, details, stack and year.
function searchText(project) {
  return [
    project.name,
    (project.standout ?? []).join(' '),
    (project.tags ?? []).join(' '),
    project.summary,
    project.details ?? '',
    project.stack.join(' '),
    project.year,
  ]
    .join(' ')
    .toLowerCase()
}

// A project's screenshot, with its caption under it. When the project has
// a live demo, the screenshot opens it. "Open live demo" beside it goes to
// the same place, so the screenshot stays out of the Tab order.
function Shot({ project }) {
  return (
    <figure className="project-figure">
      <ShotImage project={project} />
      {project.imageCaption && <figcaption className="meta caption project-caption">{project.imageCaption}</figcaption>}
    </figure>
  )
}

function ShotImage({ project }) {
  const photo = (
    <Photo
      src={project.image}
      alt={`Screenshot of the ${project.name} front page`}
      className="project-shot"
    />
  )
  if (!project.demo) return photo
  return (
    <a
      className="project-shot-link"
      href={project.demo}
      target="_blank"
      rel="noreferrer"
      tabIndex={-1}
      aria-label={`Open the ${project.name} live demo (screenshot)`}
    >
      {photo}
    </a>
  )
}

// Standout tags are filled in green with a star, except these.
const STANDOUT_LOOKS = {
  personal: { mark: '♥', className: 'project-tag-personal' },
  'in progress': { mark: '⚠', className: 'project-tag-progress' },
}

// A project's tags (standout ones first), its stack and its links.
function ProjectMeta({ project }) {
  return (
    <>
      {(project.standout?.length > 0 || project.tags?.length > 0) && (
        <ul className="project-tags" aria-label="Tags">
          {(project.standout ?? []).map((tag) => {
            const look = STANDOUT_LOOKS[tag]
            return (
              <li key={tag} className={look ? `project-tag-standout ${look.className}` : 'project-tag-standout'}>
                <span aria-hidden="true">{look?.mark ?? '★'} </span>
                {tag}
              </li>
            )
          })}
          {(project.tags ?? []).map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      )}
      <p className="meta project-tech">
        <span className="tags-label">Stack:</span> {project.stack.join(', ')}
      </p>
      {(project.repo || project.demo) && (
        <p className="row-links">
          {project.repo && <ExternalLink href={project.repo}>View code</ExternalLink>}
          {project.demo && <ExternalLink href={project.demo}>Open live demo</ExternalLink>}
        </p>
      )}
    </>
  )
}

// One project's text: a Fold closed to its name, year, tags, stack and links.
// Opening it shows the summary and any details between the name and the tags,
// pushing the rest down. Only the name and year stick while it is open. Its
// screenshot sits to the right (under the name on a phone) and grows while it
// is open (Projects.css).
function ProjectText({ project, startOpen }) {
  return (
    <Fold
      heading="h3"
      className="project-fold"
      startOpen={startOpen}
      title={
        <>
          {project.name} <span className="project-year">{project.year}</span>
        </>
      }
      foot={<ProjectMeta project={project} />}
    >
      <p>{project.summary}</p>
      {project.details && <p>{project.details}</p>}
    </Fold>
  )
}

// Rows use the shared .row classes in styles/shared.css. A project with a
// screenshot shows it beside the text (it comes first in the markup, but CSS
// puts it on the right); one without gets no image area at all.
// Projects marked `startOpen` in projects.js start open, whatever the sort.
// While searching, every match is open, so you can see what matched.
export default function Projects({ tab }) {
  const [query, setQuery] = useState('')
  const [newestFirst, setNewestFirst] = useState(true)
  const headRef = useRef(null)
  const listRef = useRef(null)

  // The search header's height goes in --fold-top, so an open project's title
  // sticks just below it. It changes when the tools wrap or the count shows.
  useLayoutEffect(() => {
    const head = headRef.current
    const update = () => listRef.current.style.setProperty('--fold-top', `${head.offsetHeight}px`)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(head)
    return () => observer.disconnect()
  }, [])

  // Every word typed has to appear somewhere in the project.
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const searching = words.length > 0
  // Projects from the same year keep their order in projects.js.
  const shown = projects
    .filter((project) => words.every((word) => searchText(project).includes(word)))
    .sort((a, b) => (newestFirst ? b.year - a.year : a.year - b.year))

  return (
    <Section tab={tab}>
      {/* The search bar, sort button and match count stay at the top of the
          box while the list scrolls under them. */}
      <div ref={headRef} className="project-head">
        <div className="project-tools">
          <label className="project-search">
            <span className="prompt" aria-hidden="true">
              $ grep
            </span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="search projects"
              aria-label="Search projects"
              spellCheck={false}
              autoComplete="off"
            />
          </label>
          <button
            type="button"
            className="text-button project-sort"
            onClick={() => setNewestFirst((value) => !value)}
          >
            sort: {newestFirst ? 'newest' : 'oldest'} first {newestFirst ? '↓' : '↑'}
          </button>
        </div>

        <p className="project-count meta" aria-live="polite">
          {words.length > 0 &&
            (shown.length === 0
              ? `No projects match "${query.trim()}".`
              : `${shown.length} of ${projects.length} projects match.`)}
        </p>
      </div>

      <ul ref={listRef} className="rows">
        {projectsNote && words.length === 0 && (
          <li className="row note">
            <span className="prompt">#</span> {projectsNote}
          </li>
        )}
        {/* The key changes when a search starts or ends, so the projects
            open (all matches) or reset (only `startOpen` ones) at that moment. */}
        {shown.map((project) => (
          <li
            key={project.name + (searching ? ' (search)' : '')}
            className={project.image ? 'row project has-shot' : 'row project'}
          >
            {project.image && <Shot project={project} />}
            <ProjectText project={project} startOpen={searching || Boolean(project.startOpen)} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
