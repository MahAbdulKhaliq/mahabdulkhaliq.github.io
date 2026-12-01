import { useId, useLayoutEffect, useRef, useState } from 'react'
import { experience } from '../../content/experience.js'
import Reveal from '../../components/Reveal/Reveal.jsx'

// One part of a job, closed to its title and a sub-title (dates and role)
// until clicked, unless it starts open. Each part opens on its own.
function Area({ area, startOpen = false }) {
  const [open, setOpen] = useState(startOpen)
  const id = useId()
  const sub = [area.dates, area.role].filter(Boolean).join(' · ')

  // Closing an area from its stuck title would leave the reader past its
  // end, further down the list. Scroll back by how far the area's top has
  // gone above its title first, so the closed title stays where it was.
  function toggle(event) {
    if (open) {
      const item = event.currentTarget.closest('.job-area')
      const above = item.querySelector('h4').getBoundingClientRect().top - item.getBoundingClientRect().top
      if (above > 0) item.closest('.out-scroll')?.scrollBy(0, -above)
    }
    setOpen((value) => !value)
  }

  return (
    <li className="job-area">
      <h4>
        <button
          type="button"
          className="text-button reveal-toggle job-area-toggle"
          aria-expanded={open}
          aria-controls={id}
          onClick={toggle}
        >
          <span className="job-area-mark" aria-hidden="true">
            ▸
          </span>
          <span className="job-area-title">{area.title}</span>
          {sub && <span className="job-area-sub">{sub}</span>}
        </button>
      </h4>
      <Reveal id={id} open={open}>
        <ul className="points">
          {area.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </Reveal>
    </li>
  )
}

// An area's first and last year, from dates like '2023 to 2026' or '2021'.
function years(area) {
  const found = area.dates.match(/\d{4}/g).map(Number)
  return [found[0], found[found.length - 1]]
}

// Earliest first: by the year an area starts, then the year it ends. Areas
// with the same years keep their order in experience.js.
function byDate(a, b) {
  const [startA, endA] = years(a)
  const [startB, endB] = years(b)
  return startA - startB || endA - endB
}

// The job list. Styled by the shared .row and .points classes, and laid out
// as a log by ExperienceTab.css. Each job is its employer and dates, its
// title (which also names the employer for screen readers) in a header that
// stays at the top of the box until the next job's header pushes it out, a
// "Highlights" row, a closed row per area, then its skills, so the whole
// list stays short enough to scan on a phone. Only the latest job's
// highlights start open, so a visitor who clicks nothing still reads some.
export default function Experience() {
  return (
    <ol className="rows">
      {experience.map((job, index) => (
        <Job key={job.role + job.dates} job={job} first={index === 0} />
      ))}
    </ol>
  )
}

// One job. Its header's height goes in --job-head-h, so an open area's title
// can stick just below the header (see ExperienceTab.css). The height changes
// with the width, since a long title wraps on a phone.
function Job({ job, first }) {
  const jobRef = useRef(null)
  const headRef = useRef(null)

  useLayoutEffect(() => {
    const head = headRef.current
    const update = () => jobRef.current.style.setProperty('--job-head-h', `${head.offsetHeight}px`)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(head)
    return () => observer.disconnect()
  }, [])

  return (
    <li ref={jobRef} className="row job">
      <div ref={headRef} className="job-head">
        <div className="job-org">
          <p className="job-employer" aria-hidden="true">
            {job.company}
          </p>
          <p className="meta">{job.dates}</p>
        </div>
        <h3>
          {job.role}
          <span className="sr-only">, {job.company}</span>
        </h3>
      </div>
      <ul className="job-areas">
        <Area area={{ title: 'Highlights', points: job.highlights }} startOpen={first} />
        {[...(job.areas ?? [])].sort(byDate).map((area) => (
          <Area key={area.title} area={area} />
        ))}
      </ul>
      {job.skills && (
        <p className="meta job-skills">
          <span className="tags-label">Skills:</span> {job.skills.join(', ')}
        </p>
      )}
    </li>
  )
}
