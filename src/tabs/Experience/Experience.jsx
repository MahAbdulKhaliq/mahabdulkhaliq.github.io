import { useId, useState } from 'react'
import { experience } from '../../content/experience.js'
import Reveal from '../../components/Reveal/Reveal.jsx'

// One part of a job, closed to its title and a sub-title (dates and role)
// until clicked, unless it starts open. Each part opens on its own.
function Area({ area, startOpen = false }) {
  const [open, setOpen] = useState(startOpen)
  const id = useId()
  const sub = [area.dates, area.role].filter(Boolean).join(' · ')
  return (
    <li className="job-area">
      <h4>
        <button
          type="button"
          className="text-button reveal-toggle job-area-toggle"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((value) => !value)}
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
        <li key={job.role + job.dates} className="row job">
          <div className="job-head">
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
            <Area area={{ title: 'Highlights', points: job.highlights }} startOpen={index === 0} />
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
      ))}
    </ol>
  )
}
