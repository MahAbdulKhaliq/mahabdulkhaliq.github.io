import { useId, useState } from 'react'
import Reveal from '../Reveal/Reveal.jsx'
import './Fold.css'

// A section closed to its title (and an optional sub-title) until clicked,
// unless it starts open. While open, its title sticks to the top of the
// scrolling box, or below a header set in --fold-top, until the section has
// scrolled past. `heading` is the title's heading level.
export default function Fold({ title, sub, startOpen = false, heading: Heading = 'h4', className, children }) {
  const [open, setOpen] = useState(startOpen)
  const id = useId()

  // Closing from a stuck title would leave the reader past the section,
  // further down the page. Scroll back by how far the section's top has gone
  // above its title first, so the closed title stays where it was.
  function toggle(event) {
    if (open) {
      const fold = event.currentTarget.closest('.fold')
      const above = fold.querySelector('.fold-head').getBoundingClientRect().top - fold.getBoundingClientRect().top
      if (above > 0) fold.closest('.out-scroll')?.scrollBy(0, -above)
    }
    setOpen((value) => !value)
  }

  return (
    <div className={className ? `fold ${className}` : 'fold'}>
      <Heading className="fold-head">
        <button
          type="button"
          className="text-button reveal-toggle fold-toggle"
          aria-expanded={open}
          aria-controls={id}
          onClick={toggle}
        >
          <span className="fold-mark" aria-hidden="true">
            ▸
          </span>
          <span className="fold-title">{title}</span>
          {sub && <span className="fold-sub">{sub}</span>}
        </button>
      </Heading>
      <Reveal id={id} open={open}>
        {children}
      </Reveal>
    </div>
  )
}
